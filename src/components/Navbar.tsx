import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useVault } from '../context/VaultContext'
import { Button } from './Button'

const NAV_LINKS = [
  { to: '/', label: 'HOME', num: '01' },
  { to: '/memberships', label: 'MEMBERSHIPS', num: '02' },
  { to: '/classes', label: 'CLASSES', num: '03' },
  { to: '/trainers', label: 'TRAINERS', num: '04' },
  { to: '/about', label: 'ABOUT', num: '05' },
  { to: '/contact', label: 'CONTACT', num: '06' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { openMembershipModal } = useVault()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location.pathname, location.search])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ease-[var(--ease-vault)] ${
          scrolled
            ? 'border-b border-line bg-bg/92 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-bg/80 to-transparent'
        }`}
      >
        <div
          className={`vault-container flex items-center justify-between transition-all duration-500 ${
            scrolled ? 'h-16 md:h-[72px]' : 'h-20 md:h-24'
          }`}
        >
          <Link
            to="/"
            aria-label="IRONVAULT home"
            className="group flex items-center gap-3 focus-visible:outline-offset-4"
          >
            <span className="flex h-9 w-9 items-center justify-center bg-lime text-bg transition-transform duration-300 group-hover:scale-105">
              <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true" fill="currentColor">
                <path d="M2 4h6v16h7v8H2V4Z" />
                <path d="M18 4h12v6h-6v18h-6V4Z" />
              </svg>
            </span>
            <span className="display text-[1.75rem] tracking-[0.02em] text-ink">
              IRON<span className="text-lime">VAULT</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `group relative flex items-center gap-1.5 py-2 font-mono text-[0.6875rem] font-medium tracking-[0.16em] transition-colors duration-200 ${
                    isActive ? 'text-lime' : 'text-ink/75 hover:text-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="text-[0.5625rem] text-dim group-hover:text-lime/70">
                      {link.num}
                    </span>
                    <span>{link.label}</span>
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px bg-lime transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Button size="sm" onClick={() => openMembershipModal()} arrow>
              BOOK NOW
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors hover:border-lime hover:text-lime lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[95] flex flex-col bg-bg px-6 pb-10 pt-28 lg:hidden"
          >
            <div className="flex-1 overflow-y-auto">
              <p className="eyebrow mb-6">NAVIGATION / IRONVAULT</p>
              <nav aria-label="Mobile navigation" className="flex flex-col border-t border-line">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `flex items-baseline justify-between border-b border-line py-4 transition-colors ${
                          isActive ? 'text-lime' : 'text-ink'
                        }`
                      }
                    >
                      <span className="display text-[2.5rem]">{link.label}</span>
                      <span className="font-mono text-xs text-dim">{link.num}</span>
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <Button
                size="lg"
                fullWidth
                arrow
                onClick={() => {
                  setMenuOpen(false)
                  openMembershipModal()
                }}
              >
                BOOK YOUR SESSION
              </Button>
              <p className="meta text-center">EST. 2014 · MUMBAI · OPEN 365 DAYS</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
