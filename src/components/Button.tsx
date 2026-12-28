import { ArrowUpRight } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'lime' | 'outline' | 'ghost' | 'solid'
type Size = 'sm' | 'md' | 'lg'

interface CommonProps {
  children: ReactNode
  variant?: Variant
  size?: Size
  icon?: ReactNode
  arrow?: boolean
  className?: string
  fullWidth?: boolean
}

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: string
    href?: string
  }

const variantClasses: Record<Variant, string> = {
  lime: 'bg-lime text-bg hover:bg-ink hover:text-bg border border-lime hover:border-ink',
  outline:
    'bg-transparent text-ink border border-line-strong hover:border-lime hover:text-lime',
  ghost: 'bg-transparent text-muted border border-transparent hover:text-lime',
  solid: 'bg-ink text-bg border border-ink hover:bg-lime hover:border-lime',
}

const sizeClasses: Record<Size, string> = {
  sm: 'min-h-10 px-4 text-[0.6875rem] tracking-[0.16em]',
  md: 'min-h-12 px-6 text-[0.75rem] tracking-[0.16em]',
  lg: 'min-h-14 px-8 text-[0.8125rem] tracking-[0.18em]',
}

export function Button({
  children,
  variant = 'lime',
  size = 'md',
  icon,
  arrow = false,
  className = '',
  fullWidth = false,
  to,
  href,
  ...rest
}: ButtonProps) {
  const classes = [
    'vault-btn group inline-flex items-center justify-center gap-3 font-mono font-semibold uppercase',
    'transition-all duration-300 ease-[var(--ease-vault)] active:scale-[0.97]',
    'cursor-pointer select-none disabled:opacity-40 disabled:pointer-events-none',
    variantClasses[variant],
    sizeClasses[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer">
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}
