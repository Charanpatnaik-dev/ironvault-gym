import { AboutPreview } from '../sections/AboutPreview'
import { FaqAccordion } from '../sections/FaqAccordion'
import { FacilityGallery } from '../sections/FacilityGallery'
import { FinalCta } from '../sections/FinalCta'
import { Hero } from '../sections/Hero'
import { PlansSection } from '../sections/PlansSection'
import { Programs } from '../sections/Programs'
import { MarqueeBand, Stats } from '../sections/Stats'
import { Testimonials } from '../sections/Testimonials'
import { TrainerShowcase } from '../sections/TrainerShowcase'

export function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutPreview />
      <MarqueeBand />
      <Programs />
      <TrainerShowcase />
      <FacilityGallery />
      <PlansSection />
      <Testimonials />
      <FaqAccordion limit={6} />
      <FinalCta />
    </>
  )
}
