import { ArrowRight, Bookmark } from 'lucide-react'
import { OutfitCard } from '../components/OutfitCard'
import { Button, Eyebrow } from '../components/ui'
import { useWardrobe } from '../context/WardrobeContext'
import type { SavedLook } from '../lib/storage'
import type { OutfitSuggestion } from '../types/api'

interface LooksScreenProps {
  savedLooks: SavedLook[]
  onUnsave: (outfit: OutfitSuggestion) => void
  onGoToStylist: () => void
}

export function LooksScreen({ savedLooks, onUnsave, onGoToStylist }: LooksScreenProps) {
  const { items } = useWardrobe()
  const byId = new Map(items.map((item) => [item.item_id, item]))

  return (
    <div className="animate-fade-up">
      <section className="mb-7">
        <Eyebrow className="mb-1 text-brass">THE LOOKBOOK</Eyebrow>
        <h1 className="font-display text-[32px] leading-[1.2] tracking-[-0.015em] text-ink lg:text-[40px]">
          Saved Looks
        </h1>
        <p className="mt-1 font-body text-[12px] text-ink-soft">
          {savedLooks.length} {savedLooks.length === 1 ? 'look' : 'looks'} in your book
        </p>
      </section>

      {savedLooks.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-card border border-hairline bg-paper px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-hairline bg-surface-soft text-brass">
            <Bookmark className="h-6 w-6" strokeWidth={1.5} />
          </span>
          <Eyebrow className="text-ink-muted">NOTHING SAVED YET</Eyebrow>
          <h2 className="font-display text-[24px] text-ink">Your lookbook is a blank page.</h2>
          <p className="max-w-sm font-body text-[14px] leading-relaxed text-ink-soft">
            Generate a few combinations with your stylist, then bookmark the ones that feel like you.
          </p>
          <Button onClick={onGoToStylist}>
            Compose a look
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="space-y-5">
          {savedLooks.map((saved, index) => (
            <div key={saved.id} className="space-y-2">
              <OutfitCard
                outfit={saved.outfit}
                index={index}
                byId={byId}
                saved
                onToggleSave={() => onUnsave(saved.outfit)}
              />
              <p className="eyebrow px-1 text-ink-muted">
                SAVED {new Date(saved.savedAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
