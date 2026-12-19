import { ProxyAgent } from 'undici'

const emailPattern = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/

export function createContactHandler({ env = process.env, fetchImpl = globalThis.fetch } = {}) {
  const attempts = new Map()
  let dispatcher
  return async function contact(req, res) {
    res.setHeader('Cache-Control', 'no-store')
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST')
      return res.status(405).json({ error: 'Method not allowed' })
    }
    // Browser submissions must originate from this site. No CORS access is granted.
    const origin = req.headers.origin
    if (origin && origin !== env.SITE_ORIGIN) {
      try {
        if (new URL(origin).host !== req.headers.host) return res.status(403).json({ error: 'Forbidden' })
      } catch {
        return res.status(403).json({ error: 'Forbidden' })
      }
    }
    // Best-effort per-instance throttling; use Vercel Firewall for a shared limit.
    const now = Date.now()
    for (const [key, value] of attempts) if (value.reset <= now) attempts.delete(key)
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'unknown'
    const attempt = attempts.get(ip) || { count: 0, reset: now + 600000 }
    if (attempt.count >= 5 || attempts.size >= 10000) {
      res.setHeader('Retry-After', '600')
      return res.status(429).json({ error: 'Too many requests' })
    }
    attempt.count++
    attempts.set(ip, attempt)
    if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).json({ error: 'Expected JSON' })
    let data
    try {
      const body = req.body
      if (typeof body === 'string' && Buffer.byteLength(body) > 16000) return res.status(413).json({ error: 'Request too large' })
      data = typeof body === 'string' ? JSON.parse(body) : body
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid body')
    } catch {
      return res.status(400).json({ error: 'Invalid request' })
    }
    const limits = { service: 150, description: 1500, timeline: 100, name: 100, email: 150, company: 100, website: 200 }
    const fields = {}
    for (const [key, limit] of Object.entries(limits)) {
      const value = data[key] ?? ''
      if (typeof value !== 'string' || value.length > limit) return res.status(400).json({ error: 'Invalid fields' })
      fields[key] = value.trim()
    }
    if (fields.website) return res.status(400).json({ error: 'Invalid request' })
    if (!fields.service || !fields.name || fields.description.length < 10 || !emailPattern.test(fields.email) || /[\r\n]/.test(fields.service + fields.name)) {
      return res.status(400).json({ error: 'Invalid fields' })
    }
    const token = env.BALE_BOT_TOKEN?.trim()
    const chatIds = [...new Set((env.BALE_CHAT_ID || '').split(',').map(id => id.trim()).filter(Boolean))]
    if (!token || !chatIds.length) {
      return res.status(503).json({ error: 'Contact service unavailable' })
    }
    try {
      if (env.BALE_PROXY_URL?.trim()) dispatcher ??= new ProxyAgent(env.BALE_PROXY_URL.trim())
      // Attempt every recipient, even when another recipient fails.
      const deliveries = await Promise.allSettled(chatIds.map(async chatId => {
        const response = await fetchImpl(`https://tapi.bale.ai/bot${encodeURIComponent(token).replace(/%3A/gi, ':')}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(15000),
          ...(dispatcher ? { dispatcher } : {}),
          body: JSON.stringify({
            chat_id: chatId,
            text: [
            'درخواست جدید از وب‌سایت کدکلید', '',
            `خدمت درخواستی: ${fields.service}`, `شرح پروژه: ${fields.description}`,
            `زمان شروع: ${fields.timeline || 'مشخص نشده'}`, '',
            `نام: ${fields.name}`, `ایمیل: ${fields.email}`, `شرکت: ${fields.company || 'مشخص نشده'}`,
            ].join('\n'),
          }),
        })
        const result = await response.json()
        if (!response.ok || result.ok !== true || !result.result?.message_id) {
          return ({ 401: 'BALE_TOKEN_INVALID', 403: 'BALE_CHAT_FORBIDDEN', 400: 'BALE_REQUEST_REJECTED', 429: 'BALE_RATE_LIMITED' })[result.error_code || response.status] || 'BALE_REJECTED'
        }
        return null
      }))
      const failed = deliveries.find(delivery => delivery.status === 'rejected' || delivery.value)
      if (failed?.status === 'rejected') throw failed.reason
      if (failed?.status === 'fulfilled') {
        const code = failed.value
        console.error('Contact message delivery failed:', code)
        return res.status(502).json({ error: 'Message delivery failed', code })
      }
      return res.status(200).json({ success: true })
    } catch (error) {
      // Do not log request content, provider responses, or token-bearing URLs.
      const code = error.name === 'TimeoutError' || ['ETIMEDOUT', 'UND_ERR_CONNECT_TIMEOUT'].includes(error.cause?.code)
        ? 'BALE_TIMEOUT'
        : error instanceof SyntaxError ? 'BALE_INVALID_RESPONSE' : 'BALE_CONNECTION_FAILED'
      console.error('Contact message delivery failed:', code)
      return res.status(502).json({ error: 'Message delivery failed', code })
    }
  }
}

export default createContactHandler()

