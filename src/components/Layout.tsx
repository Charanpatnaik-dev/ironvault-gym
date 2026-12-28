import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { BackToTop } from './BackToTop'
import { ClassModal } from './ClassModal'
import { Footer } from './Footer'
import { MembershipModal } from './MembershipModal'
import { Navbar } from './Navbar'
import { ToastStack } from './ToastStack'

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="min-h-dvh bg-bg text-ink">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[200] -translate-y-24 bg-lime px-4 py-2 font-mono text-xs font-bold text-bg transition-transform focus:translate-y-0"
      >
        SKIP TO CONTENT
      </a>
      <Navbar />
      <main id="main-content" ref={mainRef} tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <BackToTop />
      <ToastStack />
      <MembershipModal />
      <ClassModal />
    </div>
  )
}
