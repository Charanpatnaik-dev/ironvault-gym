import { Check, Minus } from 'lucide-react'
import { Button } from '../components/Button'
import { Reveal } from '../components/Motion'
import { SectionHead } from '../components/SectionHead'
import { useVault } from '../context/VaultContext'
import { PLANS, formatINR } from '../data/site'

export const COMPARISON_ROWS: Array<{
  label: string
  starter: boolean | string
  pro: boolean | string
  elite: boolean | string
}> = [
  { label: 'Gym floor access', starter: true, pro: true, elite: true },
  { label: 'Basic equipment', starter: true, pro: true, elite: true },
  { label: 'Full premium equipment & platforms', starter: false, pro: true, elite: true },
  { label: 'Locker & shower access', starter: true, pro: true, elite: true },
  { label: 'Personal fitness assessment', starter: false, pro: true, elite: true },
  { label: 'Group workout sessions', starter: false, pro: true, elite: true },
  { label: 'Personal trainer sessions', starter: false, pro: false, elite: true },
  { label: 'Nutrition consultation', starter: false, pro: false, elite: true },
  { label: 'Priority class booking (48h early)', starter: false, pro: false, elite: true },
  { label: '24/7 keycard access', starter: false, pro: false, elite: true },
]

export function PlansSection({ showComparison = false }: { showComparison?: boolean }) {
  const { openMembershipModal } = useVault()

  return (
    <section id="memberships" className="vault-container py-20 md:py-32">
      <SectionHead
        index="05"
        eyebrow="MEMBERSHIP TIERS"
        title={
          <>
            PICK YOUR<br />
            <span className="text-lime">LEVEL OF COMMITMENT.</span>
          </>
        }
        description="Transparent monthly rates. Choose 1, 3, 6 or 12 months at booking — longer terms unlock savings up to 20%."
        action={
          <Button to="/book-now" variant="outline" arrow>
            VIEW MY BOOKINGS
          </Button>
        }
      />

      <div className="grid gap-px border border-line bg-line lg:grid-cols-3">
        {PLANS.map((plan, i) => (
          <Reveal
            key={plan.id}
            delay={i * 0.08}
            className={`flex flex-col bg-surface p-7 sm:p-9 ${
              plan.featured ? 'relative bg-surface-2' : ''
            }`}
          >
            {plan.badge && (
              <span className="absolute right-0 top-0 bg-lime px-3 py-1 font-mono text-[0.625rem] font-bold tracking-[0.14em] text-bg">
                {plan.badge}
              </span>
            )}
            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono text-[0.6875rem] tracking-[0.2em] text-dim">
                0{i + 1} / TIER
              </span>
              <span className="h-2 w-2 rotate-45 bg-lime" />
            </div>
            <h3 className="display text-[clamp(2.75rem,5vw,4.25rem)] leading-none">
              {plan.name}
            </h3>
            <p className="mt-2 min-h-10 text-sm text-muted">{plan.tagline}</p>
            <div className="my-7 border-y border-line py-6">
              <p className="font-display text-[clamp(3.25rem,6vw,5rem)] font-extrabold leading-none tabular-nums">
                {formatINR(plan.monthlyPrice)}
              </p>
              <p className="meta mt-2">PER MONTH · NO HIDDEN FEES</p>
            </div>
            <ul className="mb-8 flex-1 space-y-3.5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-lime/15 text-lime">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-ink/90">{feature}</span>
                </li>
              ))}
            </ul>
            <Button
              fullWidth
              variant={plan.featured ? 'lime' : 'outline'}
              size="lg"
              arrow
              onClick={() => openMembershipModal(plan.id)}
            >
              SELECT {plan.name}
            </Button>
            <p className="mt-3 font-mono text-[0.625rem] tracking-[0.12em] text-dim">
              {plan.accentNote.toUpperCase()}
            </p>
          </Reveal>
        ))}
      </div>

      {showComparison && (
        <Reveal className="mt-16">
          <div className="mb-6 flex items-end justify-between gap-4 border-b border-line pb-4">
            <div>
              <p className="eyebrow mb-2">SIDE BY SIDE</p>
              <h3 className="display text-4xl sm:text-5xl">COMPARE BENEFITS</h3>
            </div>
            <p className="meta hidden sm:block">ALL PLANS · DEMO BOOKING</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line-strong">
                  <th className="py-4 pr-4 font-mono text-[0.6875rem] tracking-[0.16em] text-muted">
                    BENEFIT
                  </th>
                  {PLANS.map((p) => (
                    <th
                      key={p.id}
                      className={`px-4 py-4 font-display text-2xl ${
                        p.featured ? 'text-lime' : 'text-ink'
                      }`}
                    >
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-line">
                    <th scope="row" className="py-4 pr-4 text-sm font-normal text-muted">
                      {row.label}
                    </th>
                    {(['starter', 'pro', 'elite'] as const).map((key) => {
                      const val = row[key]
                      return (
                        <td key={key} className="px-4 py-4">
                          {val === true ? (
                            <Check className="h-4 w-4 text-lime" aria-label="Included" />
                          ) : val === false ? (
                            <Minus className="h-4 w-4 text-dim" aria-label="Not included" />
                          ) : (
                            <span className="text-xs text-ink">{val}</span>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      )}
    </section>
  )
}
