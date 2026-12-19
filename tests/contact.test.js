import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createContactHandler } from '../api/contact.js'

const env = { BALE_BOT_TOKEN: '123:test-only', BALE_CHAT_ID: '987654321' }
const body = { service: 'توسعه وب', description: 'شرح پروژه برای ارسال درخواست همکاری', name: 'کاربر', email: 'visitor@example.com' }
async function request(handler, changes = {}) {
  const req = { method: 'POST', headers: { 'content-type': 'application/json', host: 'example.com', origin: 'https://example.com' }, body, ...changes }
  const res = { code: 200, headers: {}, setHeader(key, value) { this.headers[key] = value }, status(code) { this.code = code; return this }, json(data) { this.data = data; return this } }
  await handler(req, res)
  return res
}
test('sends the contact details to the configured Bale chat', async () => {
  let message, endpoint, settings
  const handler = createContactHandler({ env, async fetchImpl(url, options) { endpoint = url; settings = options; message = JSON.parse(options.body); return Response.json({ ok: true, result: { message_id: 123 } }) } })
  assert.equal((await request(handler)).code, 200)
  assert.equal(endpoint, `https://tapi.bale.ai/bot${env.BALE_BOT_TOKEN}/sendMessage`)
  assert.equal(message.chat_id, env.BALE_CHAT_ID)
  assert.ok(message.text.includes(body.email))
  assert.ok(message.text.includes(body.description))
  assert.equal(settings.method, 'POST')
  assert.ok(settings.signal instanceof AbortSignal)
  assert.equal(settings.dispatcher, undefined)
})
test('requires Bale credentials instead of reusing Telegram credentials', async () => {
  const handler = createContactHandler({
    env: { TELEGRAM_BOT_TOKEN: '123:old-provider', TELEGRAM_CHAT_ID: '987654321' },
    fetchImpl() { assert.fail('Must not send without Bale credentials') },
  })
  assert.equal((await request(handler)).code, 503)
})
test('delivers to every configured chat once, trimming and deduplicating IDs', async () => {
  const messages = []
  const handler = createContactHandler({
    env: { ...env, BALE_CHAT_ID: ' 1755052834, 33001848,1755052834, ' },
    async fetchImpl(url, options) {
      messages.push(JSON.parse(options.body))
      return Response.json({ ok: true, result: { message_id: 123 } })
    },
  })
  assert.equal((await request(handler)).code, 200)
  assert.deepEqual(messages.map(message => message.chat_id), ['1755052834', '33001848'])
  assert.equal(messages[0].text, messages[1].text)
})
test('attempts both recipients and reports failure if one delivery fails', async () => {
  for (const fail of [
    () => Response.json({ ok: false, error_code: 403 }, { status: 403 }),
    () => { throw new TypeError('Network failure') },
  ]) {
    const recipients = []
    const handler = createContactHandler({
      env: { ...env, BALE_CHAT_ID: '1755052834,33001848' },
      async fetchImpl(url, options) {
        const { chat_id } = JSON.parse(options.body)
        recipients.push(chat_id)
        if (chat_id === '1755052834') return fail()
        return Response.json({ ok: true, result: { message_id: 123 } })
      },
    })
    const result = await request(handler)
    assert.equal(result.code, 502)
    assert.equal(result.data.success, undefined)
    assert.deepEqual(recipients, ['1755052834', '33001848'])
  }
})
test('rejects invalid input and header injection before sending', async () => {
  const handler = createContactHandler({ env, fetchImpl() { throw new Error('Must not send') } })
  for (const change of [{ email: 'bad' }, { name: '  ' }, { service: 'hi\r\nBcc: spam@example.com' }, { description: 'short' }, { website: 'bot.example' }]) {
    assert.equal((await request(handler, { body: { ...body, ...change } })).code, 400)
  }
})
test('rejects unsupported methods, foreign origins, malformed JSON and oversized fields', async () => {
  const handler = createContactHandler({ env })
  assert.equal((await request(handler, { method: 'GET' })).code, 405)
  assert.equal((await request(handler, { headers: { host: 'example.com', origin: 'https://other.example' } })).code, 403)
  assert.equal((await request(handler, { body: '{' })).code, 400)
  assert.equal((await request(handler, { body: { ...body, description: 'a'.repeat(1501) } })).code, 400)
})
test('missing configuration and Bale rejection never report success', async () => {
  assert.equal((await request(createContactHandler({ env: {} }))).code, 503)
  const failed = createContactHandler({ env, fetchImpl: async () => Response.json({ ok: false, description: 'Rejected' }) })
  const result = await request(failed)
  assert.equal(result.code, 502)
  assert.equal(result.data.success, undefined)
})
test('HTTP errors, network errors, and malformed provider responses fail safely', async () => {
  for (const fetchImpl of [
    async () => Response.json({ ok: true, result: { message_id: 123 } }, { status: 500 }),
    async () => { throw new Error('Token-bearing network error') },
    async () => new Response('not json'),
    async () => Response.json({ ok: true }),
  ]) {
    const result = await request(createContactHandler({ env, fetchImpl }))
    assert.equal(result.code, 502)
    assert.equal(result.data.error, 'Message delivery failed')
  }
})
test('throttles repeated attempts', async () => {
  const handler = createContactHandler({ env: {} })
  for (let i = 0; i < 5; i++) await request(handler)
  assert.equal((await request(handler)).code, 429)
})
test('reports connection timeout without exposing error details', async () => {
  const handler = createContactHandler({ env, fetchImpl: async () => {
    throw new TypeError('secret token in URL', { cause: { code: 'ETIMEDOUT' } })
  } })
  const result = await request(handler)
  assert.equal(result.code, 502)
  assert.equal(result.data.code, 'BALE_TIMEOUT')
  assert.ok(!JSON.stringify(result.data).includes('secret'))
})
test('uses an optional proxy and trims configured credentials', async () => {
  let settings, endpoint
  const handler = createContactHandler({
    env: { ...env, BALE_BOT_TOKEN: ` ${env.BALE_BOT_TOKEN} `, BALE_CHAT_ID: ` ${env.BALE_CHAT_ID} `, BALE_PROXY_URL: 'http://127.0.0.1:8080' },
    async fetchImpl(url, options) {
      endpoint = url
      settings = options
      return Response.json({ ok: true, result: { message_id: 123 } })
    },
  })
  assert.equal((await request(handler)).code, 200)
  assert.equal(endpoint, `https://tapi.bale.ai/bot${env.BALE_BOT_TOKEN}/sendMessage`)
  assert.equal(JSON.parse(settings.body).chat_id, env.BALE_CHAT_ID)
  assert.ok(settings.dispatcher)
  await settings.dispatcher.close()
})
