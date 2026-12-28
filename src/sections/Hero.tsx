import { assetPath } from '../lib/assetPath';
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { useVault } from '../context/VaultContext'
import { Button } from '../components/Button'

export function Hero() {
  const { openMembershipModal } = useVault()
  const reduce = useReducedMotion()

  const fadeUp = (delay: number) => ({
    initial: reduce ? { opacity: 1 } : { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-bg pt-28 md:pt-32">
      <motion.img
        src={assetPath('/images/hero.jpg')}
        alt="Athlete training under dramatic lighting inside IRONVAULT"
        initial={reduce ? { scale: 1 } : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 h-full w-full object-cover object-center"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-bg/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-bg/70" />
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.06]" />

      {/* Editorial vertical marker */}
      <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 items-center gap-4 lg:flex">
        <span className="font-mono text-[0.625rem] tracking-[0.25em] text-ink/60 [writing-mode:vertical-rl]">
          MUMBAI Â· LOWER PAREL Â· EST. 2014
        </span>
        <span className="h-20 w-px bg-lime/60" />
      </div>

      <div className="vault-container relative z-10 flex flex-1 flex-col justify-center py-12 md:py-16">
        <motion.div {...fadeUp(0.1)} className="mb-7 flex items-center gap-4">
          <span className="h-px w-10 bg-lime" />
          <span className="eyebrow">PRIVATE PERFORMANCE CLUB Â· MUMBAI</span>
        </motion.div>

        <h1 className="display max-w-[15ch] text-[clamp(3.75rem,11.5vw,11rem)]">
          <motion.span {...fadeUp(0.18)} className="block text-ink">
            BUILT
          </motion.span>
          <motion.span {...fadeUp(0.28)} className="block text-ink">
            DIFFERENT.
          </motion.span>
          <motion.span {...fadeUp(0.38)} className="block text-lime">
            TRAIN DIFFERENT.
          </motion.span>
        </h1>

        <motion.p
          {...fadeUp(0.5)}
          className="mt-7 max-w-lg text-base leading-relaxed text-ink/75 sm:text-lg"
        >
          An uncompromising training floor for people who measure progress in pounds lifted,
          seconds shaved and standards raised. No crowds. No shortcuts. Just the work.
        </motion.p>

        <motion.div
          {...fadeUp(0.62)}
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <Button size="lg" arrow onClick={() => openMembershipModal()}>
            BOOK YOUR SESSION
          </Button>
          <Button size="lg" variant="outline" to="/memberships" arrow>
            EXPLORE MEMBERSHIPS
          </Button>
        </motion.div>
      </div>

      <div className="relative z-10 border-t border-line/70">
        <div className="vault-container flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 font-mono text-[0.625rem] tracking-[0.16em] text-muted">
            <MapPin className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
            LEVEL 3, THE VAULT COMPLEX Â· LOWER PAREL
          </div>
          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <span className="font-mono text-[0.625rem] tracking-[0.16em] text-muted">
              MONâ€“FRI 05:30 â€“ 23:00
            </span>
            <a
              href="#stats"
              className="group flex items-center gap-2 font-mono text-[0.625rem] tracking-[0.16em] text-lime"
            >
              SCROLL TO EXPLORE
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform group-hover:translate-y-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Floating corner arrow */}
      <motion.div
        {...fadeUp(0.9)}
        className="pointer-events-none absolute bottom-24 right-6 hidden h-24 w-24 items-center justify-center border border-lime/30 lg:flex"
      >
        <ArrowUpRight className="h-8 w-8 text-lime/70" aria-hidden="true" />
      </motion.div>
    </section>
  )
}


