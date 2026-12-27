import { useEffect } from 'react'
import { X } from 'lucide-react'
import { categoryLabel, capitalize, colorToHex } from '../lib/format'
import type { WardrobeItem } from '../types/api'
import { Eyebrow, Tag } from './ui'

interface GarmentDetailModalProps {
  item: WardrobeItem | null
  onClose: () => void
}

export function GarmentDetailModal({ item, onClose }: GarmentDetailModalProps) {
  useEffect(() => {
    if (!item) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/45 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={item.description}
      onClick={onClose}
    >
      <div
        className="animate-fade-up max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-[20px] border border-hairline bg-paper sm:rounded-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img
            src={item.image_url}
            alt={item.description}
            className="aspect-[4/3] w-full object-cover bg-surface-soft"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close garment details"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-paper/95 text-ink transition-colors hover:bg-paper"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div>
            <Eyebrow className="text-brass">AI TAGS · VERIFIED</Eyebrow>
            <h2 className="mt-1 font-display text-[28px] leading-tight text-ink">
              {item.description}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-hairline pt-4">
            <div>
              <Eyebrow className="text-ink-muted">Category</Eyebrow>
              <p className="mt-1 font-body text-[14px] font-semibold text-ink">
                {categoryLabel(item.category)}
              </p>
            </div>
            <div>
              <Eyebrow className="text-ink-muted">Subcategory</Eyebrow>
              <p className="mt-1 font-body text-[14px] font-semibold text-ink">
                {item.subcategory ? capitalize(item.subcategory) : '—'}
              </p>
            </div>
            <div>
              <Eyebrow className="text-ink-muted">Pattern</Eyebrow>
              <p className="mt-1 font-body text-[14px] font-semibold text-ink">
                {item.pattern ? capitalize(item.pattern) : '—'}
              </p>
            </div>
            <div>
              <Eyebrow className="text-ink-muted">Formality</Eyebrow>
              <div className="mt-2 flex items-center gap-1.5" aria-label={`Formality ${item.formality_level ?? 0} of 5`}>
                {[1, 2, 3, 4, 5].map((level) => (
                  <span
                    key={level}
                    className={`h-2 w-2 rounded-full ${
                      (item.formality_level ?? 0) >= level
                        ? 'bg-espresso'
                        : 'border border-hairline bg-transparent'
                    }`}
                  />
                ))}
                <span className="eyebrow ml-1 text-ink-muted">{item.formality_level ?? '—'} / 5</span>
              </div>
            </div>
          </div>

          {(item.colors?.length ?? 0) > 0 && (
            <div className="border-t border-hairline pt-4">
              <Eyebrow className="text-ink-muted">Colors</Eyebrow>
              <div className="mt-2 flex flex-wrap gap-2">
                {item.colors?.map((color, i) => (
                  <Tag key={`${color}-${i}`} className="gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-hairline"
                      style={{ backgroundColor: colorToHex(color) }}
                    />
                    {capitalize(color)}
                  </Tag>
                ))}
              </div>
            </div>
          )}

          {(item.style_tags?.length ?? 0) > 0 && (
            <div className="border-t border-hairline pt-4">
              <Eyebrow className="text-ink-muted">Style Tags</Eyebrow>
              <div className="mt-2 flex flex-wrap gap-2">
                {item.style_tags?.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
