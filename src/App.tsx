import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/Layout'
import { VaultProvider } from './context/VaultContext'
import { AboutPage } from './pages/AboutPage'
import { BookNowPage } from './pages/BookNowPage'
import { ClassesPage } from './pages/ClassesPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { MembershipsPage } from './pages/MembershipsPage'
import { TrainersPage } from './pages/TrainersPage'
import { Button } from './components/Button'

const TITLES: Record<string, string> = {
  '/': 'IRONVAULT — Built Different. Train Different.',
  '/memberships': 'Memberships — IRONVAULT Performance Club',
  '/classes': 'Class Schedule — IRONVAULT Performance Club',
  '/trainers': 'Coaching Team — IRONVAULT Performance Club',
  '/about': 'About The Club — IRONVAULT Performance Club',
  '/contact': 'Contact — IRONVAULT Performance Club',
  '/book-now': 'My Bookings — IRONVAULT Performance Club',
}

function RouteMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = TITLES[pathname] ?? 'Page Not Found — IRONVAULT'
  }, [pathname])
  return null
}

function NotFoundPage() {
  return (
    <section className="vault-container flex min-h-dvh flex-col items-center justify-center pt-24 text-center">
      <p className="eyebrow mb-4">ERROR 404 / OFF THE FLOOR</p>
      <h1 className="display text-[clamp(5rem,18vw,14rem)] leading-none text-lime">404</h1>
      <p className="mt-4 max-w-md text-muted">
        This page doesn&apos;t exist in the vault. Head back to the floor and keep training.
      </p>
      <div className="mt-8">
        <Button to="/" size="lg" arrow>
          RETURN HOME
        </Button>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <VaultProvider>
        <RouteMeta />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/memberships" element={<MembershipsPage />} />
            <Route path="/classes" element={<ClassesPage />} />
            <Route path="/trainers" element={<TrainersPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/book-now" element={<BookNowPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </VaultProvider>
    </BrowserRouter>
  )
}
