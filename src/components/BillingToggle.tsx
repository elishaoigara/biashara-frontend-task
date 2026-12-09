import type { BillingPeriod } from '../data/plans'

type Props = {
  value: BillingPeriod
  onChange: (value: BillingPeriod) => void
}

const options = [
  { value: 'one-off', label: 'One-off' },
  { value: 'monthly', label: 'Monthly' },
] as const

export default function BillingToggle({ value, onChange }: Props) {
  return (
    <div
      role="group"
      aria-label="Billing period"
      className="inline-flex rounded-full border border-line bg-white p-1"
    >
      {options.map((option) => {
        const active = value === option.value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`rounded-full px-5 py-2 text-[15px] font-semibold transition-colors ${
              active ? 'bg-navy text-white' : 'text-muted hover:text-navy'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}