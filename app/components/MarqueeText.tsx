type MarqueeTextProps = {
  /** Text fragment that repeats across the track */
  text: string
  /** Tailwind background classes for the strip wrapper */
  className?: string
  /** Tailwind text classes for each repeated word */
  textClassName?: string
  /** Animation duration in seconds (smaller = faster) */
  duration?: number
}

/**
 * Pure-CSS infinite horizontal marquee used as a section divider.
 * The track is duplicated so the translateX(-50%) loop is seamless.
 * Keyframes live in src/styles/globals.css (@keyframes marquee-left).
 */
export function MarqueeText({
  text,
  className = '',
  textClassName = '',
  duration = 22,
}: MarqueeTextProps) {
  const words = Array.from({ length: 8 }, () => text)

  return (
    <div className={`overflow-hidden whitespace-nowrap py-5 md:py-6 select-none ${className}`}>
      <div
        className="inline-flex items-center gap-8 will-change-transform"
        style={{ animation: `marquee-left ${duration}s linear infinite` }}
      >
        {words.map((w, i) => (
          <span
            key={i}
            className={`font-black uppercase leading-none ${textClassName}`}
            style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', letterSpacing: '-0.02em', fontFamily: "'Bebas Neue', sans-serif", textShadow: '0 0 40px rgba(255,255,255,0.15)' }}
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  )
}
