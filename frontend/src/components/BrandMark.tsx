interface BrandMarkProps {
  compact?: boolean
  className?: string
}

export function BrandMark({ compact = false, className = '' }: BrandMarkProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-brass bg-canvas/80 font-display text-[20px] leading-none text-brass backdrop-blur-sm">
        S
      </span>
      {!compact && (
        <span className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.2em] text-ink">
          STYLO
        </span>
      )}
    </div>
  )
}
