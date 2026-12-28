import { CountUp, Reveal } from '../components/Motion'
import { STATS } from '../data/site'

export function Stats() {
  return (
    <section id="stats" className="relative border-y border-line bg-surface">
      <div className="vault-container grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
        {STATS.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.07} className="bg-surface py-9 sm:py-12">
            <p className="display text-[clamp(2.75rem,5.5vw,4.75rem)] leading-none text-lime">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-3 font-mono text-[0.6875rem] font-semibold tracking-[0.16em] text-ink">
              {stat.label}
            </p>
            <p className="mt-1 text-xs text-dim">{stat.detail}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function MarqueeBand() {
  const words = [
    'NO SHORTCUTS',
    'NO CROWDS',
    'NO COMPROMISE',
    'ENGINEERED STRENGTH',
    'EARN EVERY REP',
    'THE VAULT STANDARD',
  ]
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-lime bg-lime py-3.5 text-bg"
    >
      <div className="animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {words.map((w) => (
              <span
                key={`${copy}-${w}`}
                className="flex items-center gap-6 px-6 font-display text-2xl font-extrabold tracking-[0.02em] sm:text-3xl"
              >
                {w}
                <span className="h-2 w-2 rotate-45 bg-bg" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
