import { useState, type FormEvent } from 'react'
import { ArrowRight, Shuffle, Sparkles } from 'lucide-react'
import { OutfitCard } from '../components/OutfitCard'
import { Button, Chip, Eyebrow, Skeleton } from '../components/ui'
import { useWardrobe } from '../context/WardrobeContext'
import type { GenerateRequest, OutfitSuggestion } from '../types/api'

const OCCASIONS = ['Casual', 'Work', 'Date Night', 'Wedding Guest', 'Vacation', 'Everyday']
const VIBES = ['Minimalist', 'Classic', 'Streetwear', 'Romantic', 'Editorial', 'Boho']
const WEATHERS = ['Any', 'Warm', 'Mild', 'Cool', 'Rainy']

interface StylistScreenProps {
  looks: OutfitSuggestion[]
  generating: boolean
  error: string | null
  onGenerate: (req: GenerateRequest) => void
  onRegenerateOne: (index: number, req: GenerateRequest) => void
  onToggleSave: (outfit: OutfitSuggestion) => void
  isSaved: (outfit: OutfitSuggestion) => boolean
  onGoToWardrobe: () => void
}

export function StylistScreen({
  looks,
  generating,
  error,
  onGenerate,
  onRegenerateOne,
  onToggleSave,
  isSaved,
  onGoToWardrobe,
}: StylistScreenProps) {
  const { items } = useWardrobe()
  const [occasion, setOccasion] = useState('Casual')
  const [vibe, setVibe] = useState('Minimalist')
  const [weather, setWeather] = useState('Any')
  const [latestRequest, setLatestRequest] = useState<GenerateRequest>({
    occasion: 'Casual',
    style_vibe: 'Minimalist',
  })

  const submit = (e?: FormEvent) => {
    e?.preventDefault()
    const req: GenerateRequest = {
      occasion,
      style_vibe: vibe,
      ...(weather !== 'Any' ? { weather } : {}),
    }
    setLatestRequest(req)
    onGenerate(req)
  }

  const surpriseMe = () => {
    const pick = <T,>(arr: readonly T[]): T =>
      arr[Math.floor(Math.random() * arr.length)] as T
    const nextOccasion = pick(OCCASIONS)
    const nextVibe = pick(VIBES)
    const nextWeather = pick(WEATHERS)
    setOccasion(nextOccasion)
    setVibe(nextVibe)
    setWeather(nextWeather)
    const req: GenerateRequest = {
      occasion: nextOccasion,
      style_vibe: nextVibe,
      ...(nextWeather !== 'Any' ? { weather: nextWeather } : {}),
    }
    setLatestRequest(req)
    onGenerate(req)
  }

  const byId = new Map(items.map((item) => [item.item_id, item]))

  return (
    <div className="animate-fade-up">
      <section className="mb-7">
        <Eyebrow className="mb-1 text-brass">THE STYLIST</Eyebrow>
        <h1 className="font-display text-[32px] leading-[1.2] tracking-[-0.015em] text-ink lg:text-[40px]">
          Compose a look
        </h1>
        <p className="mt-1.5 font-body text-[14px] leading-relaxed text-ink-soft">
          Set the mood — Stylo pairs pieces from your wardrobe into three curated outfits.
        </p>
      </section>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-card border border-hairline bg-paper px-6 py-16 text-center">
          <Eyebrow className="text-brass">FIRST, THE FOUNDATION</Eyebrow>
          <h2 className="font-display text-[24px] text-ink">Add a few pieces to begin</h2>
          <p className="max-w-sm font-body text-[14px] leading-relaxed text-ink-soft">
            Stylo composes looks using only what you own. Photograph a garment to unlock your
            personal stylist.
          </p>
          <Button onClick={onGoToWardrobe}>Go to Wardrobe</Button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-7">
          <div>
            <Eyebrow className="mb-3 text-ink-muted">01 · OCCASION</Eyebrow>
            <div className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 py-1 lg:mx-0 lg:flex-wrap lg:px-0">
              {OCCASIONS.map((o) => (
                <Chip key={o} active={occasion === o} onClick={() => setOccasion(o)}>
                  {o}
                </Chip>
              ))}
            </div>
          </div>

          <div>
            <Eyebrow className="mb-3 text-ink-muted">02 · STYLE VIBE</Eyebrow>
            <div className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 py-1 lg:mx-0 lg:flex-wrap lg:px-0">
              {VIBES.map((v) => (
                <Chip key={v} tone="brass" active={vibe === v} onClick={() => setVibe(v)}>
                  {v}
                </Chip>
              ))}
            </div>
          </div>

          <div>
            <Eyebrow className="mb-3 text-ink-muted">03 · WEATHER (OPTIONAL)</Eyebrow>
            <div className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 py-1 lg:mx-0 lg:flex-wrap lg:px-0">
              {WEATHERS.map((w) => (
                <Chip key={w} size="sm" active={weather === w} onClick={() => setWeather(w)}>
                  {w}
                </Chip>
              ))}
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-field border border-red-200 bg-red-50 px-4 py-3 font-body text-[13px] text-error">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-3 pt-1 sm:flex-row">
            <Button type="submit" className="flex-1" loading={generating}>
              {!generating && <Sparkles className="h-4 w-4" />}
              Generate Looks
              {!generating && <ArrowRight className="h-4 w-4" />}
            </Button>
            <Button type="button" variant="secondary" onClick={surpriseMe} disabled={generating}>
              <Shuffle className="h-4 w-4" />
              Surprise me
            </Button>
          </div>
        </form>
      )}

      {(generating || looks.length > 0) && (
        <section className="mt-10 space-y-6">
          <div className="flex items-end justify-between border-t border-hairline pt-5">
            <div>
              <Eyebrow className="text-ink-muted">
                {generating ? 'COMPOSING' : 'THREE LOOKS FOR YOU'}
              </Eyebrow>
              <h2 className="mt-0.5 font-display text-[24px] text-ink">
                {latestRequest.occasion} · {latestRequest.style_vibe}
              </h2>
            </div>
            <span className="eyebrow hidden text-ink-muted sm:block">CURATED BY STYLO</span>
          </div>

          {generating && looks.length === 0 ? (
            <div className="space-y-5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="space-y-3 rounded-card border border-hairline bg-paper p-5">
                  <Skeleton className="aspect-[16/7] w-full" />
                  <Skeleton className="h-5 w-2/5" />
                  <Skeleton className="h-3.5 w-full" />
                  <Skeleton className="h-3.5 w-4/5" />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {looks.map((outfit, index) => (
                <OutfitCard
                  key={`${outfit.explanation.slice(0, 32)}-${index}`}
                  outfit={outfit}
                  index={index}
                  byId={byId}
                  saved={isSaved(outfit)}
                  onToggleSave={() => onToggleSave(outfit)}
                  onRegenerate={
                    generating ? undefined : () => onRegenerateOne(index, latestRequest)
                  }
                  regenerating={generating}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  )
}
