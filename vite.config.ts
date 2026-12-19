import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv, type Plugin } from 'vite'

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

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), contactApi()],
})
