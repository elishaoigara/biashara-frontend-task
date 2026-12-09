import { formatKES } from '../data/plans'
import type { BillingPeriod, Plan } from '../data/plans'
import CheckIcon from './CheckIcon'

type Props = {
  plan: Plan
  billing: BillingPeriod
  className?: string
}

export default function PricingCard({ plan, billing, className = '' }: Props) {
  const { pricing, popular } = plan
  const headingId = `plan-${plan.id}`
  const isMonthly = billing === 'monthly'

  return (
    <article
      aria-labelledby={headingId}
      className={`relative flex flex-col rounded-card bg-white p-[30px] ${
        popular
          ? 'border-2 border-primary shadow-[0_20px_50px_-20px_rgba(94,23,235,0.35)]'
          : 'border border-line'
      } ${className}`}
    >
      {popular && (
        <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
          Most popular
        </span>
      )}

      <h3 id={headingId} className="text-[22px] font-bold">
        {plan.name}
      </h3>
      <p className="mt-2 text-[15px] text-muted">{plan.description}</p>

      {pricing.type === 'fixed' ? (
        <>
          <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
            <span className="text-4xl font-extrabold leading-none tracking-tight sm:text-[40px] lg:text-[34px] xl:text-[40px]">
              {formatKES(isMonthly ? pricing.monthly : pricing.oneOff)}
            </span>
            <span className="text-base font-semibold text-muted">
              {isMonthly ? '/month' : 'one-off'}
            </span>
          </p>
          <p className="mt-2 text-sm text-muted">
            {isMonthly
              ? `or ${formatKES(pricing.oneOff)} one-off`
              : `or ${formatKES(pricing.monthly)}/month`}
          </p>
        </>
      ) : (
        <>
          <p className="mt-6 text-4xl font-extrabold leading-none tracking-tight sm:text-[40px] lg:text-[34px] xl:text-[40px]">
            {pricing.headline}
          </p>
          <p className="mt-2 text-sm text-muted">{pricing.note}</p>
        </>
      )}

      <ul className="mt-6 space-y-3.5">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3 text-base">
            <CheckIcon />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-8">
        <button
          type="button"
          className={`w-full rounded-btn px-5 py-3.5 text-base font-semibold transition-colors ${
            popular
              ? 'bg-primary text-white hover:bg-[#4a0fc4]'
              : 'border-[1.5px] border-navy text-navy hover:bg-lavender'
          }`}
        >
          {plan.cta}
        </button>
      </div>
    </article>
  )
}