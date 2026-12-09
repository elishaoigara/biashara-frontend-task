import { useState } from 'react'
import { plans } from '../data/plans'
import type { BillingPeriod } from '../data/plans'
import BillingToggle from './BillingToggle'
import PricingCard from './PricingCard'

export default function Pricing() {
  const [billing, setBilling] = useState<BillingPeriod>('one-off')

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-lavender py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1184px] px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">Pricing</p>
          <h2
            id="pricing-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[44px] lg:leading-[1.1]"
          >
            Simple pricing for every stage
          </h2>
          <p className="mt-4 text-lg text-muted">
            Pick a package that fits your business today. You can always grow into the next one.
          </p>
          <div className="mt-8">
            <BillingToggle value={billing} onChange={setBilling} />
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              billing={billing}
              className={plan.id === 'custom' ? 'md:col-span-2 lg:col-span-1' : ''}
            />
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Prices shown are sample data for this task only.
        </p>
      </div>
    </section>
  )
}