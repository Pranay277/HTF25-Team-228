import { colorToHex, categoryLabel } from '../lib/format'
import type { WardrobeItem } from '../types/api'

interface GarmentCardProps {
  item: WardrobeItem
  onSelect: (item: WardrobeItem) => void
  index?: number
}

export function GarmentCard({ item, onSelect, index = 0 }: GarmentCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="animate-fade-up group flex flex-col overflow-hidden rounded-card border border-hairline bg-paper text-left transition-all duration-180 ease-out hover:border-brass/60 active:scale-[0.99]"
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <div className="aspect-[3/4] w-full overflow-hidden bg-surface-soft">
        <img
          src={item.image_url}
          alt={item.description}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        />
      </div>
      <div className="p-3">
        <p className="eyebrow text-ink-muted">{categoryLabel(item.category)}</p>
        <h3 className="mt-0.5 truncate font-body text-[15px] font-semibold text-ink">
          {item.description}
        </h3>
        <div className="mt-2 flex items-center gap-1.5">
          {(item.colors ?? []).slice(0, 3).map((color, i) => (
            <span
              key={`${color}-${i}`}
              title={color}
              aria-label={color}
              className="h-2.5 w-2.5 rounded-full border border-hairline"
              style={{ backgroundColor: colorToHex(color) }}
            />
          ))}
          {item.pattern && (
            <span className="eyebrow ml-auto text-[9px] text-ink-muted">{item.pattern}</span>
          )}
        </div>
      </div>
    </button>
  )
}
