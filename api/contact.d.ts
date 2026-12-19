import type { IncomingMessage } from 'node:http'

type ContactRequest = Pick<IncomingMessage, 'method' | 'headers' | 'socket'> & { body?: unknown }
type ContactResponse = {
  setHeader(name: string, value: string): unknown
  status(code: number): ContactResponse
  json(data: unknown): unknown
}
type ContactHandler = (req: ContactRequest, res: ContactResponse) => Promise<unknown>

export function createContactHandler(options?: {
  env?: Record<string, string | undefined>
  fetchImpl?: typeof globalThis.fetch
}): ContactHandler

declare const handler: ContactHandler
export default handler
