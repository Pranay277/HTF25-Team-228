import { useState, type FormEvent } from 'react'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import { BrandMark } from '../components/BrandMark'
import { Button, Eyebrow, Field } from '../components/ui'
import { useAuth } from '../context/AuthContext'
import { ApiError } from '../lib/http'

export function AuthScreen() {
  const { signIn, signUp, continueAsGuest, isDemo } = useAuth()
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      if (mode === 'signin') await signIn(email, password)
      else await signUp(email, password)
    } catch (err) {
      setError(
        err instanceof ApiError || err instanceof Error
          ? err.message
          : 'Unable to continue. Please try again.',
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-dvh bg-canvas">
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col">
        <section className="relative h-[42vh] min-h-[280px] w-full shrink-0 overflow-hidden">
          <img
            src="/images/hero-flatlay.jpg"
            alt="Curated neutral-toned garments arranged on warm linen"
            className="h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-canvas via-canvas/65 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-canvas/40 to-transparent" />
          <header className="absolute inset-x-0 top-0 z-10 px-6 pt-6">
            <BrandMark />
          </header>
        </section>

        <section className="animate-fade-up relative z-10 -mt-4 flex flex-1 flex-col justify-between px-6 pb-8">
          <div>
            <div className="mb-7">
              <Eyebrow className="mb-2 text-brass">
                {isDemo ? 'DEMO STUDIO · AI OUTFIT PLANNER' : 'AI OUTFIT PLANNER'}
              </Eyebrow>
              <h1 className="font-display text-[32px] leading-[1.2] tracking-[-0.015em] text-ink">
                {mode === 'signin' ? 'Your closet, reimagined.' : 'Begin your collection.'}
              </h1>
              <p className="mt-2 font-body text-[14px] leading-relaxed text-ink-soft">
                {mode === 'signin'
                  ? "Photograph what you own. Let Stylo compose looks you'll actually wear."
                  : 'Create an account to catalogue your wardrobe and let Stylo style it.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <Field
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                label="Email"
                placeholder="claire@atelier.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <div className="relative">
                <Field
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                  required
                  minLength={6}
                  label="Password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="[&_input]:pr-11"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-0 top-5 flex h-11 w-11 items-center justify-center text-ink-muted hover:text-ink"
                >
                  {showPassword ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
                </button>
              </div>

              {error && (
                <p role="alert" className="rounded-field border border-red-200 bg-red-50 px-3 py-2.5 font-body text-[13px] text-error">
                  {error}
                </p>
              )}

              <div className="pt-2">
                <Button type="submit" fullWidth loading={busy}>
                  {mode === 'signin' ? 'Sign In' : 'Create Account'}
                  {!busy && <ArrowRight className="h-4 w-4" />}
                </Button>
              </div>
            </form>

            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => {
                  setMode((m) => (m === 'signin' ? 'signup' : 'signin'))
                  setError(null)
                }}
                className="inline-flex min-h-11 items-center px-3 font-body text-[14px] text-ink-soft underline decoration-hairline underline-offset-4 transition-colors hover:text-ink"
              >
                {mode === 'signin' ? 'Create an account' : 'Already have an account? Sign In'}
              </button>
            </div>
          </div>

          <div className="pt-4">
            <div className="mb-4 w-full border-t border-hairline" />
            <div className="text-center">
              <button
                type="button"
                onClick={continueAsGuest}
                className="eyebrow inline-flex min-h-11 items-center px-4 text-ink-soft transition-colors hover:text-ink"
              >
                Continue as guest
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
