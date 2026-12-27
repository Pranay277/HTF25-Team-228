export type GarmentCategory =
  | 'top'
  | 'bottom'
  | 'outerwear'
  | 'shoes'
  | 'accessories'
  | (string & {})

export interface WardrobeItem {
  item_id: string
  owner_id?: string
  description: string
  image_url: string
  category: GarmentCategory
  subcategory?: string
  colors?: string[]
  pattern?: string
  style_tags?: string[]
  formality_level?: number
  created_at?: string
}

export interface GenerateRequest {
  occasion: string
  style_vibe: string
  weather?: string
}

export interface OutfitSuggestion {
  outfit_items: string[]
  explanation: string
  tip: string
}

export interface AuthSession {
  access_token: string
  user?: {
    id?: string
    email?: string
  } | null
  email?: string
}

export type Screen = 'wardrobe' | 'add' | 'stylist' | 'looks'
