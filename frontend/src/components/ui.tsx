import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react'
import { LoaderCircle } from 'lucide-react'

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>
}

type ButtonVariant = 'primary' | 'secondary' | 'brass' | 'ghost'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  loading?: boolean
  fullWidth?: boolean
}

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-espresso text-white hover:bg-ink active:scale-[0.99] border border-espresso',
  secondary:
    'bg-paper text-ink border border-hairline hover:bg-surface-soft active:scale-[0.99]',
  brass: 'bg-brass text-white border border-brass hover:bg-brass-deep active:scale-[0.99]',
  ghost: 'bg-transparent text-ink-soft border border-transparent hover:text-ink hover:bg-surface-soft',
}

export function Button({
  variant = 'primary',
  loading = false,
  fullWidth = false,
  className = '',
  children,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 font-body text-[14px] font-semibold transition-all duration-180 ease-out disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  )
}

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
  tone?: 'espresso' | 'brass'
  size?: 'md' | 'sm'
}

export function Chip({
  active = false,
  tone = 'espresso',
  size = 'md',
  className = '',
  children,
  ...rest
}: ChipProps) {
  const activeStyle =
    tone === 'brass'
      ? 'border-brass bg-brass-wash/40 text-brass-deep'
      : 'border-espresso bg-espresso text-white'
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-mono uppercase tracking-[0.08em] transition-all duration-180 ease-out active:scale-95 ${
        size === 'sm' ? 'min-h-8 px-3 text-[10px]' : 'min-h-11 px-5 text-[11px]'
      } ${
        active
          ? activeStyle
          : 'border border-hairline bg-paper text-ink-soft hover:bg-surface-soft hover:text-ink'
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export function Tag({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-hairline bg-surface-soft px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink ${className}`}
    >
      {children}
    </span>
  )
}

export function Field({
  label,
  action,
  className = '',
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { label: string; action?: ReactNode }) {
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor={rest.id} className="eyebrow text-ink-soft">
          {label}
        </label>
        {action}
      </div>
      <input
        className="h-11 w-full rounded-field border border-hairline bg-paper px-4 font-body text-[14px] text-ink placeholder:text-ink-muted/70 transition-all duration-180 ease-out focus:border-brass focus:outline-none focus:ring-1 focus:ring-brass"
        {...rest}
      />
    </div>
  )
}

export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`skeleton rounded-card ${className}`} aria-hidden="true" />
}
