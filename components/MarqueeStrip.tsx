export function MarqueeStrip() {
  const TEXT = 'THE FOLD · UNFOLD · ROLL ON · KNOW · ±0.1 LB · FOR 12M WHEELCHAIR USERS · '
  return (
    <section aria-hidden="true" className="overflow-hidden py-4 border-y border-charcoal/10 bg-parchment-mid">
      <div
        className="marquee-track flex whitespace-nowrap"
        style={{ animation: 'marquee 40s linear infinite' }}
      >
        <span className="font-display text-[18vw] md:text-[12vw] text-charcoal/[0.07] leading-none">
          {TEXT}
        </span>
        <span className="font-display text-[18vw] md:text-[12vw] text-charcoal/[0.07] leading-none" aria-hidden="true">
          {TEXT}
        </span>
      </div>
    </section>
  )
}
