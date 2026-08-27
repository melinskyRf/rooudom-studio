interface SectionGradientProps {
  from: string
  to: string
  className?: string
}

export function SectionGradient({ from, to, className = '' }: SectionGradientProps) {
  return (
    <div
      className={`absolute bottom-0 left-0 right-0 h-12 md:h-16 pointer-events-none ${className}`}
      style={{
        background: `linear-gradient(to bottom, ${from}00 0%, ${to}40 100%)`,
      }}
      aria-hidden
    />
  )
}
