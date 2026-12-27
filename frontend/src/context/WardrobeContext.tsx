import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { IS_DEMO_MODE } from '../config'
import { api } from '../lib/api'
import { DEMO_WARDROBE, demoGenerateOutfits } from '../lib/demo'
import type { GenerateRequest, OutfitSuggestion, WardrobeItem } from '../types/api'
import { useAuth } from './AuthContext'

interface WardrobeContextValue {
  items: WardrobeItem[]
  loading: boolean
  error: string | null
  addItem: (file: File) => Promise<WardrobeItem>
  refresh: () => Promise<void>
  generateLooks: (request: GenerateRequest) => Promise<OutfitSuggestion[]>
}

const WardrobeContext = createContext<WardrobeContextValue | null>(null)

const DEMO_EXTRA_KEY = 'stylo.demo-extra-items.v1'

function loadDemoExtras(): WardrobeItem[] {
  try {
    const raw = window.localStorage.getItem(DEMO_EXTRA_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as WardrobeItem[]) : []
  } catch {
    return []
  }
}

function persistDemoExtras(items: WardrobeItem[]): void {
  try {
    window.localStorage.setItem(DEMO_EXTRA_KEY, JSON.stringify(items))
  } catch {
    return
  }
}

function inferDemoTags(name: string, imageUrl: string): WardrobeItem {
  const lower = name.toLowerCase()
  const category = /jean|trouser|pant|short|skirt/.test(lower)
    ? 'bottom'
    : /blazer|coat|jacket|cardigan/.test(lower)
      ? 'outerwear'
      : /shoe|sneaker|loafer|boot|heel/.test(lower)
        ? 'shoes'
        : /bag|belt|scarf|hat|watch|jewel/.test(lower)
          ? 'accessories'
          : 'top'
  return {
    item_id: `demo-user-${crypto.randomUUID()}`,
    description: name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim() || 'New Piece',
    image_url: imageUrl,
    category,
    subcategory: category,
    colors: ['neutral'],
    pattern: 'solid',
    style_tags: ['casual', 'minimalist'],
    formality_level: 3,
  }
}

const delay = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms))

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Could not read the selected image.'))
    reader.readAsDataURL(file)
  })
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
}

export function WardrobeProvider({ children }: { children: ReactNode }) {
  const { session, isAuthenticated } = useAuth()
  const [items, setItems] = useState<WardrobeItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    if (!isAuthenticated || !session) {
      setItems([])
      return
    }
    setLoading(true)
    setError(null)
    try {
      if (IS_DEMO_MODE) {
        await delay(450)
        setItems([...loadDemoExtras(), ...DEMO_WARDROBE])
      } else {
        setItems(await api.getWardrobe(session.access_token))
      }
    } catch (err) {
      setError(errorMessage(err))
      setItems([])
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated, session])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const addItem = useCallback(
    async (file: File): Promise<WardrobeItem> => {
      if (!session) throw new Error('Please sign in to add pieces to your wardrobe.')
      if (IS_DEMO_MODE) {
        const [dataUrl] = await Promise.all([fileToDataUrl(file), delay(2600)])
        const item = inferDemoTags(file.name, dataUrl)
        setItems((prev) => {
          const next = [item, ...prev]
          persistDemoExtras(next.filter((i) => i.item_id.startsWith('demo-user-')))
          return next
        })
        return item
      }
      const item = await api.addWardrobeItem(session.access_token, file)
      setItems((prev) => [item, ...prev])
      return item
    },
    [session],
  )

  const generateLooks = useCallback(
    async (request: GenerateRequest): Promise<OutfitSuggestion[]> => {
      if (!session) throw new Error('Please sign in to compose looks.')
      if (IS_DEMO_MODE) {
        await delay(1700)
        return demoGenerateOutfits(items, request.occasion, request.style_vibe, request.weather)
      }
      return api.generateOutfit(session.access_token, request)
    },
    [items, session],
  )

  const value = useMemo<WardrobeContextValue>(
    () => ({ items, loading, error, addItem, refresh, generateLooks }),
    [items, loading, error, addItem, refresh, generateLooks],
  )

  return <WardrobeContext.Provider value={value}>{children}</WardrobeContext.Provider>
}

export function useWardrobe(): WardrobeContextValue {
  const ctx = useContext(WardrobeContext)
  if (!ctx) throw new Error('useWardrobe must be used within WardrobeProvider')
  return ctx
}
