type Props = { className?: string }

export default function CheckIcon({ className = '' }: Props) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-6 shrink-0 place-items-center rounded-full bg-lavender text-primary ${className}`}
    >
      <svg
        viewBox="0 0 12 12"
        className="size-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2.5 6.5l2.2 2.2L9.5 3.8" />
      </svg>
    </span>
  )
}