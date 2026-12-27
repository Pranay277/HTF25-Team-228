import { describe, expect, it } from 'vitest'
import { capitalize, categoryLabel, colorToHex, lookFingerprint, lookTitle } from '../lib/format'

describe('format helpers', () => {
  it('maps known colors and falls back to neutral hairline', () => {
    expect(colorToHex('Camel')).toBe('#B08968')
    expect(colorToHex('  ivory ')).toBe('#F4EFE6')
    expect(colorToHex('chartreuse')).toBe('#D0C4BE')
  })

  it('capitalizes and normalizes category labels', () => {
    expect(capitalize('')).toBe('')
    expect(capitalize('minimalist')).toBe('Minimalist')
    expect(categoryLabel('outerwear')).toBe('Outerwear')
    expect(categoryLabel('formal_wear')).toBe('Formal wear')
  })

  it('builds deterministic look titles and fingerprints', () => {
    expect(lookTitle(0)).toMatch(/^Look 01 — /)
    expect(lookTitle(6)).toMatch(/^Look 07 — /)
    expect(lookFingerprint(['b', 'a'], 'Work', 'Classic')).toBe(
      lookFingerprint(['a', 'b'], 'work', 'classic'),
    )
  })
})
