import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from '../components/Motion'
import { SectionHead } from '../components/SectionHead'
import { FAQS } from '../data/site'

export function FaqAccordion({ limit }: { limit?: number }) {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id)
  const items = limit ? FAQS.slice(0, limit) : FAQS

  return (
    <section id="faq" className="vault-container py-20 md:py-32">
      <SectionHead
        index="07"
        eyebrow="COMMON QUESTIONS"
        title={
          <>
            KNOW BEFORE<br />
            <span className="text-lime">YOU STEP IN.</span>
          </>
        }
        description="Everything about memberships, classes, access and how this demo booking experience works."
      />

      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <div className="sticky top-28 border border-line bg-surface p-6">
            <p className="eyebrow mb-3">STILL HAVE A QUESTION?</p>
            <p className="text-sm leading-relaxed text-muted">
              Our front desk team is on the floor every day. Reach out directly and we&apos;ll get
              back to you within one business day.
            </p>
            <a
              href="mailto:train@ironvault.club"
              className="mt-5 inline-block font-mono text-xs font-semibold tracking-[0.14em] text-lime underline underline-offset-4 transition-opacity hover:opacity-75"
            >
              TRAIN@IRONVAULT.CLUB
            </a>
          </div>
        </Reveal>

        <div className="divide-y divide-line border-y border-line lg:col-span-8">
          {items.map((faq, i) => {
            const open = openId === faq.id
            return (
              <div key={faq.id}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : faq.id)}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${faq.id}`}
                    id={`faq-trigger-${faq.id}`}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-lime"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[0.6875rem] text-lime">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-xl font-semibold uppercase tracking-wide sm:text-2xl">
                        {faq.question}
                      </span>
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-300 ${
                        open
                          ? 'border-lime bg-lime text-bg'
                          : 'border-line text-muted group-hover:border-lime group-hover:text-lime'
                      }`}
                    >
                      {open ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 pl-8 pr-12 text-sm leading-relaxed text-muted sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
