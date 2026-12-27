import { Bookmark, RefreshCw } from 'lucide-react'
import { lookTitle } from '../lib/format'
import type { OutfitSuggestion, WardrobeItem } from '../types/api'
import { Eyebrow } from './ui'

interface OutfitCardProps {
  outfit: OutfitSuggestion
  index: number
  byId: Map<string, WardrobeItem>
  saved: boolean
  onToggleSave: () => void
  onRegenerate?: () => void
  regenerating?: boolean
}

export function OutfitCard({
  outfit,
  index,
  byId,
  saved,
  onToggleSave,
  onRegenerate,
  regenerating = false,
}: OutfitCardProps) {
  return (
    <article className="animate-fade-up space-y-4 rounded-card border border-hairline bg-paper p-5">
      <div
        className="grid gap-2.5"
        style={{ gridTemplateColumns: `repeat(${Math.max(Math.min(outfit.outfit_items.length, 4), 1)}, minmax(0, 1fr))` }}
      >
        {outfit.outfit_items.map((id, position) => {
          const item = byId.get(id)
          return (
            <div
              key={`${id}-${position}`}
              className="relative aspect-[3/4] overflow-hidden rounded-lg border border-hairline bg-surface-soft"
            >
              {item ? (
                <img
                  src={item.image_url}
                  alt={item.description}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center p-2 text-center font-mono text-[9px] uppercase text-ink-muted">
                  Piece unavailable
                </div>
              )}
              <span className="absolute left-1.5 top-1.5 rounded border border-hairline bg-paper/90 px-1.5 py-0.5 font-mono text-[10px] text-ink">
                {String(position + 1).padStart(2, '0')}
              </span>
              {item && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent px-2 pb-1.5 pt-5 font-body text-[10px] font-medium leading-tight text-white">
                  {item.description}
                </span>
              )}
            </div>
          )
        })}
      </div>

      <div className="space-y-2">
        <h3 className="font-display text-[20px] leading-snug text-ink">{lookTitle(index)}</h3>
        <p className="font-body text-[14px] leading-relaxed text-ink-soft">{outfit.explanation}</p>
      </div>

      <hr className="border-t border-hairline" />

      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-olive" />
          <Eyebrow className="text-olive-deep">STYLING TIP</Eyebrow>
        </div>
        <p className="font-body text-[12px] leading-relaxed text-ink-soft">{outfit.tip}</p>
      </div>

      <div className="flex items-center gap-3 pt-1">
        <button
          type="button"
          onClick={onToggleSave}
          aria-pressed={saved}
          className={`inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border px-4 font-body text-[12px] font-semibold transition-all duration-180 ease-out active:scale-95 ${
            saved
              ? 'border-brass-wash bg-brass-wash/70 text-brass-deep'
              : 'border-hairline bg-paper text-ink hover:bg-surface-soft'
          }`}
        >
          <Bookmark className="h-[18px] w-[18px]" fill={saved ? 'currentColor' : 'none'} />
          {saved ? 'Saved' : 'Save Look'}
        </button>
        {onRegenerate && (
          <button
            type="button"
            onClick={onRegenerate}
            disabled={regenerating}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-hairline bg-paper px-4 font-body text-[12px] font-semibold text-ink transition-all duration-180 ease-out hover:bg-surface-soft active:scale-95 disabled:opacity-50"
          >
            <RefreshCw className={`h-[18px] w-[18px] ${regenerating ? 'animate-spin' : ''}`} />
            Regenerate
          </button>
        )}
      </div>
    </article>
  )
}
