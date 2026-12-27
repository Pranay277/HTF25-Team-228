import { useMemo, useState } from 'react'
import { Search, RefreshCw } from 'lucide-react'
import { GarmentCard } from '../components/GarmentCard'
import { GarmentDetailModal } from '../components/GarmentDetailModal'
import { Button, Eyebrow, Skeleton } from '../components/ui'
import { useWardrobe } from '../context/WardrobeContext'
import { categoryLabel } from '../lib/format'
import type { WardrobeItem } from '../types/api'

const CATEGORIES = ['all', 'top', 'bottom', 'outerwear', 'shoes', 'accessories']

export function WardrobeScreen({ onAdd }: { onAdd: () => void }) {
  const { items, loading, error, refresh } = useWardrobe()
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<WardrobeItem | null>(null)

  const categories = useMemo(() => {
    const present = new Set(items.map((i) => i.category.toLowerCase()))
    return CATEGORIES.filter((c) => c === 'all' || present.has(c))
  }, [items])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((item) => {
      const matchCategory = category === 'all' || item.category.toLowerCase() === category
      const matchQuery =
        !q ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.subcategory ?? '').toLowerCase().includes(q) ||
        (item.colors ?? []).some((c) => c.toLowerCase().includes(q)) ||
        (item.style_tags ?? []).some((t) => t.toLowerCase().includes(q))
      return matchCategory && matchQuery
    })
  }, [items, category, query])

  return (
    <div className="animate-fade-up">
      <section className="mb-6">
        <Eyebrow className="mb-1 text-ink-muted">THE COLLECTION</Eyebrow>
        <h1 className="font-display text-[32px] leading-[1.2] tracking-[-0.015em] text-ink lg:text-[40px]">
          Your Wardrobe
        </h1>
        <p className="mt-1 font-body text-[12px] text-ink-soft">
          {loading ? 'Cataloguing your pieces…' : `${items.length} ${items.length === 1 ? 'piece' : 'pieces'} catalogued`}
        </p>
      </section>

      <div className="relative mb-5">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search garments, fabrics, or colors..."
          aria-label="Search wardrobe"
          className="h-11 w-full rounded-field border border-hairline bg-paper pl-10 pr-4 font-body text-[14px] text-ink placeholder:text-ink-muted/80 transition-all duration-180 focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass"
        />
      </div>

      <div className="no-scrollbar -mx-6 mb-6 flex items-center gap-2 overflow-x-auto px-6 py-1 lg:mx-0 lg:px-0">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
            className={`inline-flex min-h-11 shrink-0 items-center rounded-full px-5 font-mono text-[11px] uppercase tracking-[0.08em] transition-all duration-180 ease-out active:scale-95 ${
              category === cat
                ? 'border border-espresso bg-espresso text-white'
                : 'border border-hairline bg-paper text-ink-soft hover:bg-surface-soft hover:text-ink'
            }`}
          >
            {cat === 'all' ? 'All' : categoryLabel(cat)}
          </button>
        ))}
      </div>

      {error ? (
        <div className="flex flex-col items-center gap-3 rounded-card border border-hairline bg-paper px-6 py-14 text-center">
          <Eyebrow className="text-error">SOMETHING WENT WRONG</Eyebrow>
          <p className="font-body text-[14px] text-ink-soft">{error}</p>
          <Button variant="secondary" onClick={() => void refresh()}>
            <RefreshCw className="h-4 w-4" />
            Try again
          </Button>
        </div>
      ) : loading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="overflow-hidden rounded-card border border-hairline bg-paper">
              <Skeleton className="aspect-[3/4] rounded-none" />
              <div className="space-y-2 p-3">
                <Skeleton className="h-2.5 w-12" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-card border border-hairline bg-paper px-6 py-16 text-center">
          <Eyebrow className="text-brass">AN EMPTY CANVAS</Eyebrow>
          <h2 className="font-display text-[24px] text-ink">
            {items.length === 0 ? 'Your wardrobe awaits its first piece.' : 'No pieces found'}
          </h2>
          <p className="max-w-sm font-body text-[14px] leading-relaxed text-ink-soft">
            {items.length === 0
              ? 'Photograph a garment you love. Stylo reads the cut, color, and vibe — and files it away.'
              : 'Try adjusting your search or category filter.'}
          </p>
          {items.length === 0 && <Button onClick={onAdd}>Add your first piece</Button>}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((item, index) => (
            <GarmentCard key={item.item_id} item={item} index={index} onSelect={setSelected} />
          ))}
        </div>
      )}

      <GarmentDetailModal item={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
