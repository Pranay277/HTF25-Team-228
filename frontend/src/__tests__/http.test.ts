import { afterEach, describe, expect, it, vi } from 'vitest'
import { ApiError, request } from '../lib/http'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

function mockFetch(impl: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>) {
  const fn = vi.fn(impl)
  vi.stubGlobal('fetch', fn)
  return fn
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

describe('request', () => {
  it('sends bearer auth and parses JSON', async () => {
    const fn = mockFetch(async () => jsonResponse({ ok: true }))
    const result = await request<{ ok: boolean }>('/api/v1/wardrobe/', {
      token: 'abc123',
    })
    expect(result).toEqual({ ok: true })
    const init = fn.mock.calls[0]?.[1]
    expect(init?.headers).toMatchObject({ Authorization: 'Bearer abc123' })
  })

  it('omits Content-Type for FormData uploads', async () => {
    const form = new FormData()
    form.append('file', new File(['x'], 'shirt.jpg', { type: 'image/jpeg' }))
    const fn = mockFetch(async () => jsonResponse({ item_id: '1' }))
    await request('/api/v1/wardrobe/add', { method: 'POST', body: form, token: 'tok' })
    const headers = fn.mock.calls[0]?.[1]?.headers as Record<string, string>
    expect(headers['Content-Type']).toBeUndefined()
    expect(headers.Authorization).toBe('Bearer tok')
  })

  it('throws ApiError with FastAPI detail on failure', async () => {
    mockFetch(async () => jsonResponse({ detail: 'Invalid credentials' }, 401))
    await expect(request('/api/v1/auth/login', { method: 'POST' })).rejects.toMatchObject({
      status: 401,
      message: 'Invalid credentials',
    })
  })

  it('maps abort to a 408 timeout ApiError', async () => {
    vi.useFakeTimers()
    mockFetch(async (_input, init) => {
      return await new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () =>
          reject(new DOMException('Aborted', 'AbortError')),
        )
      })
    })
    const settled = request('/api/v1/outfits/generate', { timeoutMs: 10 }).then(
      () => null,
      (e: unknown) => e,
    )
    await vi.advanceTimersByTimeAsync(10)
    const error = await settled
    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({ status: 408 })
  })
})
