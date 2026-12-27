import type { ReactNode } from 'react'
import { Bookmark, Plus, Shirt, Sparkles, LogOut } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { useAuth } from '../context/AuthContext'
import type { Screen } from '../types/api'

interface AppShellProps {
  screen: Screen
  onNavigate: (screen: Screen) => void
  onAdd: () => void
  children: ReactNode
}

const NAV_ITEMS: Array<{ id: Screen; label: string; icon: typeof Shirt }> = [
  { id: 'wardrobe', label: 'Wardrobe', icon: Shirt },
  { id: 'stylist', label: 'Stylist', icon: Sparkles },
  { id: 'looks', label: 'Looks', icon: Bookmark },
]

export function AppShell({ screen, onNavigate, onAdd, children }: AppShellProps) {
  const { email, isGuest, isDemo, signOut } = useAuth()

  return (
    <div className="min-h-dvh bg-canvas text-ink lg:flex">
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-hairline lg:bg-paper/60 lg:px-6 lg:py-8">
        <BrandMark />
        <p className="eyebrow mt-8 mb-3 text-ink-muted">THE ATELIER</p>
        <nav aria-label="Primary navigation" className="flex flex-col gap-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = screen === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-full px-4 font-body text-[14px] font-medium transition-all duration-180 ease-out ${
                  active
                    ? 'bg-espresso text-white'
                    : 'text-ink-soft hover:bg-surface-soft hover:text-ink'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
                {label}
              </button>
            )
          })}
          <button
            type="button"
            onClick={onAdd}
            className="mt-2 flex min-h-11 items-center gap-3 rounded-full border border-hairline bg-paper px-4 font-body text-[14px] font-medium text-ink transition-all duration-180 ease-out hover:border-brass hover:text-brass"
          >
            <Plus className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
            Add Piece
          </button>
        </nav>

        <div className="mt-auto space-y-3 border-t border-hairline pt-5">
          {isDemo && (
            <div className="rounded-card border border-hairline bg-surface-soft px-3 py-2.5">
              <p className="eyebrow text-brass">DEMO STUDIO</p>
              <p className="mt-1 font-body text-[12px] leading-relaxed text-ink-soft">
                Set <span className="font-mono text-[11px]">VITE_API_BASE_URL</span> to connect your
                live backend.
              </p>
            </div>
          )}
          <div className="flex items-center gap-3">
            <img
              src="/images/portrait.jpg"
              alt=""
              className="h-9 w-9 rounded-full border border-hairline object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate font-body text-[13px] font-semibold text-ink">
                {isGuest ? 'Guest Stylist' : email.split('@')[0] || 'Your Closet'}
              </p>
              <p className="truncate font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                {isGuest ? 'Exploring' : email}
              </p>
            </div>
            <button
              type="button"
              onClick={signOut}
              aria-label="Sign out"
              title="Sign out"
              className="flex h-9 w-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-mid hover:text-ink"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-hairline/60 bg-canvas/95 px-6 py-3 backdrop-blur-sm lg:hidden">
          <BrandMark />
          <button
            type="button"
            onClick={signOut}
            aria-label="Sign out"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-paper text-ink-soft transition-colors hover:text-ink"
          >
            <LogOut className="h-[18px] w-[18px]" />
          </button>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-6 pb-32 pt-6 lg:px-10 lg:pb-12 lg:pt-10">
          {children}
        </main>
      </div>

      <button
        type="button"
        onClick={onAdd}
        aria-label="Add garment"
        className="fixed bottom-24 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brass text-white shadow-[0_8px_24px_rgba(121,87,58,0.28)] transition-all duration-180 ease-out hover:bg-brass-deep active:scale-95 lg:hidden"
      >
        <Plus className="h-6 w-6" strokeWidth={1.8} />
      </button>

      <nav
        aria-label="Primary navigation"
        className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-hairline bg-paper/95 px-4 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-sm lg:hidden"
      >
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = screen === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-current={active ? 'page' : undefined}
              className={`flex min-w-[76px] flex-col items-center justify-center rounded-full px-4 py-1.5 transition-all duration-180 ease-out active:scale-95 ${
                active
                  ? 'bg-brass-wash/60 text-brass-deep'
                  : 'text-ink-muted hover:bg-surface-soft hover:text-ink'
              }`}
            >
              <Icon
                className="h-5 w-5"
                strokeWidth={active ? 2 : 1.7}
                fill={active && id === 'looks' ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span className="eyebrow mt-0.5 text-[10px]">{label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
