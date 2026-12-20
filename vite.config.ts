import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { access, readFile } from 'node:fs/promises'
import { relative, resolve } from 'node:path'

function contactApi(): Plugin {
  return {
    name: 'local-contact-api',
    async configureServer(server) {
      const { createContactHandler } = await import('./api/contact.js')
      const handler = createContactHandler({
        env: { ...loadEnv(server.config.mode, server.config.envDir, ''), ...process.env },
      })
      server.middlewares.use(async (req, res, next) => {
        if (req.url?.split('?')[0] !== '/api/contact') return next()
        const reply = {
          setHeader: (name: string, value: string) => res.setHeader(name, value),
          status(code: number) { res.statusCode = code; return this },
          json(data: unknown) {
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify(data))
          },
        }
        try {
          let size = 0
          const chunks: Buffer[] = []
          for await (const chunk of req) {
            const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
            size += buffer.length
            if (size > 16000) {
              reply.status(413).json({ error: 'Request too large' })
              return
            }
            chunks.push(buffer)
          }
          await handler({ method: req.method, headers: req.headers, socket: req.socket, body: Buffer.concat(chunks).toString('utf8') }, reply)
        } catch {
          if (!res.writableEnded) reply.status(500).json({ error: 'Contact service unavailable' })
        }
      })
    },
  }
}

function previewNotFound(): Plugin {
  return {
    name: 'preview-static-404',
    configurePreviewServer(server) {
      return () => {
        server.middlewares.use(async (req, res, next) => {
          if (!['GET', 'HEAD'].includes(req.method ?? '') || !req.headers.accept?.includes('text/html')) {
            return next()
          }
          const output = resolve(server.config.root, server.config.build.outDir)
          const pathname = new URL(req.url ?? '/', 'http://localhost').pathname
          const candidate = resolve(output, `.${pathname}`)
          try {
            if (!relative(output, candidate).startsWith('..') && pathname.endsWith('.html')) {
              const exists = await access(candidate).then(() => true, () => false)
              if (exists) return next()
            }
            const html = await readFile(resolve(output, '404.html'))
            res.statusCode = 404
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            res.end(req.method === 'HEAD' ? undefined : html)
          } catch {
            next()
          }
        })
      }
    },
  }
}

export default defineConfig(({ mode, command, isPreview }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
  const configuredOrigin = env.SITE_ORIGIN?.trim() ||
    (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
  const url = configuredOrigin ? new URL(configuredOrigin) : undefined
  if (url && (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash)) {
    throw new Error('SITE_ORIGIN must be an HTTPS origin without credentials, a path, query, or fragment.')
  }

  return {
    appType: command === 'build' || isPreview ? 'mpa' : 'spa',
    build: { assetsInlineLimit: 0 },
    define: {
      __SITE_ORIGIN__: JSON.stringify(url?.origin ?? ''),
      __SITE_INDEXABLE__: JSON.stringify(Boolean(url) && command === 'build' && (!env.VERCEL_ENV || env.VERCEL_ENV === 'production')),
    },
    plugins: [react(), tailwindcss(), contactApi(), previewNotFound()],
  }
})
