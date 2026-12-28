import type { ReactNode } from 'react'
import { Reveal } from './Motion'

interface SectionHeadProps {
  index: string
  eyebrow: string
  title: ReactNode
  description?: string
  action?: ReactNode
  align?: 'split' | 'center'
}

export function SectionHead({
  index,
  eyebrow,
  title,
  description,
  action,
  align = 'split',
}: SectionHeadProps) {
  if (align === 'center') {
    return (
      <Reveal className="mb-12 text-center md:mb-16">
        <div className="mb-5 flex items-center justify-center gap-3">
          <span className="font-mono text-[11px] text-dim">{index}</span>
          <span className="h-px w-8 bg-lime" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
        <h2 className="display mx-auto max-w-4xl text-[clamp(2.75rem,7vw,6rem)]">{title}</h2>
        {description && (
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
            {description}
          </p>
        )}
        {action && <div className="mt-8 flex justify-center">{action}</div>}
      </Reveal>
    )
  }

  return (
    <Reveal className="mb-10 flex flex-col gap-6 border-b border-line pb-8 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-4xl">
        <div className="mb-4 flex items-center gap-3">
          <span className="font-mono text-[11px] text-dim">{index}</span>
          <span className="h-px w-8 bg-lime" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
        <h2 className="display text-[clamp(2.75rem,7vw,6rem)]">{title}</h2>
      </div>
      {(description || action) && (
        <div className="flex max-w-sm flex-col gap-5 md:items-end md:text-right">
          {description && <p className="text-sm leading-relaxed text-muted md:text-base">{description}</p>}
          {action}
        </div>
      )}
    </Reveal>
  )
}
