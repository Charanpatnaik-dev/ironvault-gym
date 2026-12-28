import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from '../components/Motion'
import { SectionHead } from '../components/SectionHead'
import { TESTIMONIALS } from '../data/site'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const current = TESTIMONIALS[index]

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length)

  return (
    <section className="border-y border-line bg-surface py-20 md:py-32">
      <div className="vault-container">
        <SectionHead
          index="06"
          eyebrow="MEMBER WORDS"
          title={
            <>
              EARNED, NOT<br />
              <span className="text-lime">ADVERTISED.</span>
            </>
          }
        />

        <Reveal className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Quote className="mb-6 h-10 w-10 text-lime" aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="font-display text-[clamp(1.85rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.01em]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
                <div className="mt-8 flex items-center gap-4 border-t border-line pt-6">
                  <span className="flex h-11 w-11 items-center justify-center bg-lime font-display text-xl font-bold text-bg">
                    {current.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-mono text-xs font-semibold tracking-[0.14em] text-ink">
                      {current.name}
                    </p>
                    <p className="meta mt-0.5">
                      {current.role} · MEMBER SINCE {current.memberSince}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-between gap-8 border-t border-line pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <p className="eyebrow mb-3">MEMBER INDEX</p>
              <div className="flex gap-2">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show testimonial ${i + 1} from ${t.name}`}
                    aria-pressed={i === index}
                    className={`h-10 w-12 border font-mono text-xs transition-colors ${
                      i === index
                        ? 'border-lime bg-lime text-bg font-bold'
                        : 'border-line text-muted hover:border-line-strong hover:text-ink'
                    }`}
                  >
                    0{i + 1}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-12 w-12 items-center justify-center border border-line text-ink transition-colors hover:border-lime hover:bg-lime hover:text-bg"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-12 w-12 items-center justify-center border border-line text-ink transition-colors hover:border-lime hover:bg-lime hover:text-bg"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
