import { Maximize2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GalleryLightbox } from '../components/GalleryLightbox'
import { Reveal } from '../components/Motion'
import { SectionHead } from '../components/SectionHead'
import { GALLERY, GALLERY_CATEGORIES } from '../data/site'

export function FacilityGallery() {
  const [category, setCategory] = useState('ALL')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const items = useMemo(
    () => (category === 'ALL' ? GALLERY : GALLERY.filter((g) => g.category === category)),
    [category],
  )

  return (
    <section className="border-y border-line bg-surface py-20 md:py-32">
      <div className="vault-container">
        <SectionHead
          index="04"
          eyebrow="THE FACILITY"
          title={
            <>
              BUILT FOR<br />
              <span className="text-lime">SERIOUS WORK.</span>
            </>
          }
          description="Tour the floor, the racks, the conditioning bay and the recovery studio. Tap any image to expand."
        />

        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter facility images">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = cat === category
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat)
                  setLightboxIndex(null)
                }}
                className={`min-h-10 border px-4 font-mono text-[0.6875rem] tracking-[0.14em] transition-all duration-200 ${
                  active
                    ? 'border-lime bg-lime text-bg font-semibold'
                    : 'border-line text-muted hover:border-line-strong hover:text-ink'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const globalIndex = GALLERY.findIndex((g) => g.id === item.id)
            return (
              <Reveal key={item.id} delay={i * 0.05} className="bg-surface">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(globalIndex)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className="group relative block aspect-[4/3] w-full overflow-hidden bg-surface-2 text-left"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-80 transition-all duration-700 ease-[var(--ease-vault)] group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/85 via-transparent to-transparent" />
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-white/25 bg-black/40 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="meta mb-1">{item.category}</p>
                      <p className="display text-2xl">{item.title}</p>
                    </div>
                    <span className="font-mono text-[0.625rem] text-lime">
                      {String(globalIndex + 1).padStart(2, '0')}
                    </span>
                  </div>
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>

      <GalleryLightbox
        items={GALLERY}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </section>
  )
}
