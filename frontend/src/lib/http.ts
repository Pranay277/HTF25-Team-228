import { API_BASE_URL } from '../config'

export class ApiError extends Error {
  readonly status: number
  readonly details?: unknown

  constructor(message: string, status: number, details?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: BodyInit | null
  token?: string | null
  timeoutMs?: number
  headers?: Record<string, string>
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, token, timeoutMs = 60_000, headers = {} } = options
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      body,
      signal: controller.signal,
      headers: {
        ...(body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
    })

    if (!response.ok) {
      let detail: unknown
      try {
        const payload: unknown = await response.json()
        if (payload && typeof payload === 'object' && 'detail' in payload) {
          detail = (payload as { detail: unknown }).detail
        } else {
          detail = payload
        }
      } catch {
        detail = await response.text().catch(() => undefined)
      }
      const message =
        typeof detail === 'string' && detail.trim()
          ? detail
          : `Request failed (${response.status})`
      throw new ApiError(message, response.status, detail)
    }

    if (response.status === 204) {
      return undefined as T
    }

    return (await response.json()) as T
  } catch (error) {
    if (error instanceof ApiError) throw error
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiError('The AI is taking longer than expected. Please try again.', 408)
    }
    throw new ApiError('Unable to reach Stylo. Check your connection and try again.', 0, error)
  } finally {
    clearTimeout(timer)
  }
}
