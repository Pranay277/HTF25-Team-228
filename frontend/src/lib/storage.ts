import type { OutfitSuggestion } from '../types/api'

const SESSION_KEY = 'stylo.session.v1'
const SAVED_LOOKS_KEY = 'stylo.saved-looks.v1'
const SAVED_LOOKS_DETAIL_KEY = 'stylo.saved-looks-detail.v1'

export interface SavedLook {
  id: string
  outfit: OutfitSuggestion
  savedAt: string
}

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function safeSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    return
  }
}

function safeRemove(key: string): void {
  try {
    window.localStorage.removeItem(key)
  } catch {
    return
  }
}

export function loadSession<T>(): T | null {
  const raw = safeGet(SESSION_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    safeRemove(SESSION_KEY)
    return null
  }
}

export function saveSession<T>(session: T): void {
  safeSet(SESSION_KEY, JSON.stringify(session))
}

export function clearSession(): void {
  safeRemove(SESSION_KEY)
}

export function loadSavedLookIds(): string[] {
  const raw = safeGet(SAVED_LOOKS_KEY)
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : []
  } catch {
    return []
  }
}

export function saveLookIds(ids: string[]): void {
  safeSet(SAVED_LOOKS_KEY, JSON.stringify(ids))
}

export function loadSavedLooks(): SavedLook[] {
  const raw = safeGet(SAVED_LOOKS_DETAIL_KEY)
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (v): v is SavedLook =>
        !!v &&
        typeof v === 'object' &&
        typeof (v as SavedLook).id === 'string' &&
        typeof (v as SavedLook).savedAt === 'string' &&
        !!((v as SavedLook).outfit) &&
        Array.isArray((v as SavedLook).outfit?.outfit_items),
    )
  } catch {
    safeRemove(SAVED_LOOKS_DETAIL_KEY)
    return []
  }
}

export function saveSavedLooks(looks: SavedLook[]): void {
  safeSet(SAVED_LOOKS_DETAIL_KEY, JSON.stringify(looks))
}
