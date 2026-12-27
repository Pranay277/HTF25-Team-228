import { API_ENDPOINTS } from '../config'
import type { AuthSession, GenerateRequest, OutfitSuggestion, WardrobeItem } from '../types/api'
import { request } from './http'

export const api = {
  signup(email: string, password: string): Promise<AuthSession> {
    return request<AuthSession>(API_ENDPOINTS.signup, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },

  login(email: string, password: string): Promise<AuthSession> {
    return request<AuthSession>(API_ENDPOINTS.login, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },

  getWardrobe(token: string): Promise<WardrobeItem[]> {
    return request<WardrobeItem[]>(API_ENDPOINTS.wardrobe, { token })
  },

  addWardrobeItem(token: string, file: File): Promise<WardrobeItem> {
    const form = new FormData()
    form.append('file', file)
    return request<WardrobeItem>(API_ENDPOINTS.addWardrobeItem, {
      method: 'POST',
      body: form,
      token,
    })
  },

  async generateOutfit(token: string, payload: GenerateRequest): Promise<OutfitSuggestion[]> {
    const data = await request<OutfitSuggestion[] | { root: OutfitSuggestion[] }>(
      API_ENDPOINTS.generateOutfit,
      {
        method: 'POST',
        body: JSON.stringify(payload),
        token,
        timeoutMs: 120_000,
      },
    )
    return normalizeOutfits(data)
  },
}

export function normalizeOutfits(
  data: OutfitSuggestion[] | { root?: OutfitSuggestion[] } | unknown,
): OutfitSuggestion[] {
  if (Array.isArray(data)) return data
  if (data && typeof data === 'object' && 'root' in data) {
    const root = (data as { root?: unknown }).root
    if (Array.isArray(root)) return root as OutfitSuggestion[]
  }
  return []
}
