import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface PageHeroProps {
  index: string
  eyebrow: string
  title: ReactNode
  description: string
  image: string
  action?: ReactNode
}

export function PageHero({
  index,
  eyebrow,
  title,
  description,
  image,
  action,
}: PageHeroProps) {
  const reduce = useReducedMotion()
  return (
    <section className="relative flex min-h-[62vh] items-end overflow-hidden border-b border-line pt-32 pb-14 md:min-h-[70vh] md:pb-20">
      <motion.img
        src={image}
        alt=""
        aria-hidden="true"
        initial={reduce ? { scale: 1 } : { scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/70" />
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.05]" />

      <div className="vault-container relative z-10">
        <div className="mb-6 flex items-center gap-2 font-mono text-[0.625rem] tracking-[0.16em] text-muted">
          <Link to="/" className="transition-colors hover:text-lime">
            HOME
          </Link>
          <span>/</span>
          <span className="text-lime">{eyebrow}</span>
        </div>
        <div className="mb-5 flex items-center gap-3">
          <span className="font-mono text-[0.6875rem] text-dim">{index}</span>
          <span className="h-px w-8 bg-lime" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
        <h1 className="display max-w-5xl text-[clamp(3.5rem,10vw,8.5rem)]">{title}</h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">
          {description}
        </p>
        {action && <div className="mt-8 flex flex-wrap gap-3">{action}</div>}
      </div>
    </section>
  )
}
