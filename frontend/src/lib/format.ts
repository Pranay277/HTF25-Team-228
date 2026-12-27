const COLOR_HEX: Record<string, string> = {
  ivory: '#F4EFE6',
  white: '#FFFFFF',
  cream: '#F2E9D8',
  champagne: '#EABE9A',
  camel: '#B08968',
  beige: '#D8C7B2',
  oatmeal: '#DDD1BE',
  espresso: '#1E1B19',
  black: '#1C1C19',
  brown: '#5F4025',
  cognac: '#9A5B32',
  blue: '#5C7A9B',
  navy: '#2C3E57',
  denim: '#6C8AA8',
  slate: '#74808C',
  grey: '#8E8E8E',
  gray: '#8E8E8E',
  charcoal: '#4D4540',
  olive: '#6F7A5E',
  green: '#5C6F52',
  red: '#A8413A',
  burgundy: '#6E2C33',
  pink: '#D8A7A7',
  yellow: '#E0B95C',
  gold: '#C6A15B',
  purple: '#7A6285',
}

export function colorToHex(color: string): string {
  const key = color.trim().toLowerCase()
  return COLOR_HEX[key] ?? '#D0C4BE'
}

export function capitalize(value: string): string {
  const trimmed = value.trim()
  return trimmed ? trimmed.charAt(0).toUpperCase() + trimmed.slice(1) : ''
}

export function categoryLabel(category: string): string {
  return capitalize(category.replace(/[_-]/g, ' '))
}

const LOOK_TITLES = [
  'The Modern Classic',
  'Relaxed Tailoring',
  'Quiet Statement',
  'Effortless Edit',
  'After Hours',
  'Weekend Ease',
]

export function lookTitle(index: number): string {
  const base = LOOK_TITLES[index % LOOK_TITLES.length] ?? 'Curated Look'
  return `Look ${String(index + 1).padStart(2, '0')} — ${base}`
}

export function lookFingerprint(items: string[], occasion: string, vibe: string): string {
  return `${occasion.toLowerCase()}|${vibe.toLowerCase()}|${[...items].sort().join(',')}`
}
