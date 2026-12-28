import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Motion'
import { SectionHead } from '../components/SectionHead'
import { PROGRAMS } from '../data/site'

const SPANS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']

export function Programs() {
  return (
    <section className="border-t border-line bg-surface py-20 md:py-32">
      <div className="vault-container">
        <SectionHead
          index="02"
          eyebrow="TRAINING PROGRAMS"
          title={
            <>
              FOUR DISCIPLINES.<br />
              <span className="text-lime">ONE OBSESSION.</span>
            </>
          }
          description="Every program is coached, periodized and built to make you measurably better — not just sweaty."
        />

        <div className="grid gap-px bg-line lg:grid-cols-12">
          {PROGRAMS.map((program, i) => (
            <Reveal
              key={program.id}
              delay={i * 0.08}
              className={`${SPANS[i]} bg-surface`}
            >
              <Link
                to={`/classes?category=${encodeURIComponent(program.category)}`}
                className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden bg-surface-2 p-6 sm:p-8"
              >
                <img
                  src={program.image}
                  alt={program.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-65 transition-all duration-700 ease-[var(--ease-vault)] group-hover:scale-105 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-bg/10" />
                <div className="absolute left-6 top-6 flex items-center gap-3 sm:left-8 sm:top-8">
                  <span className="bg-lime px-2.5 py-1 font-mono text-[0.6875rem] font-bold text-bg">
                    {program.number}
                  </span>
                  <span className="font-mono text-[0.625rem] tracking-[0.18em] text-ink/70">
                    {program.tags.join(' / ')}
                  </span>
                </div>
                <div className="relative z-10">
                  <p className="eyebrow mb-2">{program.subtitle}</p>
                  <div className="flex items-end justify-between gap-4">
                    <h3 className="display text-[clamp(2rem,4vw,3.5rem)] leading-[0.95]">
                      {program.title}
                    </h3>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-line-strong text-ink transition-all duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-bg">
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/70">
                    {program.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
