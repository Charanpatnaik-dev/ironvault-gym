import { assetPath } from '../lib/assetPath';
import { useVault } from '../context/VaultContext'
import { Button } from '../components/Button'
import { Reveal } from '../components/Motion'

export function FinalCta() {
  const { openMembershipModal } = useVault()

  return (
    <section className="relative overflow-hidden border-t border-line py-24 md:py-36">
      <img
        src={assetPath('/images/cta.jpg')}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/50" />
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.05]" />

      <div className="vault-container relative z-10">
        <Reveal>
          <p className="eyebrow mb-5">NO MORE TOMORROW</p>
          <h2 className="display max-w-4xl text-[clamp(3.25rem,9vw,8.5rem)]">
            YOUR STRONGEST<br />
            <span className="text-lime">SELF STARTS HERE.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/75">
            Book a session, pick your tier, reserve a class. The floor is ready â€” the only
            variable is you.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" arrow onClick={() => openMembershipModal()}>
              BOOK YOUR SESSION
            </Button>
            <Button size="lg" variant="outline" to="/classes" arrow>
              EXPLORE CLASSES
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}


