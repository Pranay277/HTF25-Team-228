const raw = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, '') ?? ''

export const API_BASE_URL = raw
export const IS_DEMO_MODE = raw.length === 0

export const API_ENDPOINTS = {
  signup: '/api/v1/auth/signup',
  login: '/api/v1/auth/login',
  wardrobe: '/api/v1/wardrobe/',
  addWardrobeItem: '/api/v1/wardrobe/add',
  generateOutfit: '/api/v1/outfits/generate',
} as const
