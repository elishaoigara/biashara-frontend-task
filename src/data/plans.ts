export type BillingPeriod = 'one-off' | 'monthly'

export type Plan = {
  id: string
  name: string
  description: string
  pricing:
    | { type: 'fixed'; oneOff: number; monthly: number }
    | { type: 'custom'; headline: string; note: string }
  features: string[]
  cta: string
  popular?: boolean
}

export const formatKES = (amount: number) => `KES ${amount.toLocaleString('en-US')}`

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'For small shops and freelancers getting online.',
    pricing: { type: 'fixed', oneOff: 25000, monthly: 2500 },
    features: [
      'One-page website',
      'Mobile-friendly design',
      'WhatsApp chat button',
      '1 month of support',
    ],
    cta: 'Choose Starter',
  },
  {
    id: 'business',
    name: 'Business',
    description: 'For growing businesses that sell online.',
    pricing: { type: 'fixed', oneOff: 60000, monthly: 6000 },
    features: [
      'Up to 8 pages',
      'Edit content yourself (CMS)',
      'M-PESA payments',
      'Basic SEO setup',
      '3 months of support',
    ],
    cta: 'Choose Business',
    popular: true,
  },
  {
    id: 'custom',
    name: 'Custom',
    description: 'For web apps, systems and integrations.',
    pricing: { type: 'custom', headline: "Let's talk", note: 'Quoted after a free consultation' },
    features: [
      'Web or mobile app',
      'Integrations (M-PESA, ERP, APIs)',
      'Dedicated project lead',
      'Ongoing support plans',
    ],
    cta: 'Book a call',
  },
]