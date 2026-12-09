import { useEffect, useState } from 'react'
import logo from '../assets/logo.png'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  // Close on Escape while the menu is open
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  // Reset when the viewport grows to desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (mq.matches) setOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex h-[68px] max-w-[1184px] items-center justify-between px-5 md:px-8 lg:h-[76px]">
        <a href="#home" className="shrink-0 rounded-md">
          <img
            src={logo}
            alt="Biashara Softwares – Smart tech for business"
            className="h-9 w-auto sm:h-10"
          />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {links.map((link, i) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-current={i === 0 ? 'page' : undefined}
                  className={`rounded-md text-base font-medium transition-colors ${
                    i === 0 ? 'text-primary' : 'text-muted hover:text-navy'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contact"
          className="hidden rounded-btn bg-primary px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#4a0fc4] lg:inline-flex"
        >
          Get a quote
        </a>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
          className="grid size-11 place-items-center rounded-btn border border-line text-navy transition-colors hover:bg-lavender lg:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`${open ? 'block' : 'hidden'} border-t border-line bg-white lg:hidden`}
      >
        <ul className="mx-auto max-w-[1184px] px-5 py-3 md:px-8">
          {links.map((link, i) => (
            <li key={link.label}>
              <a
                href={link.href}
                aria-current={i === 0 ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className={`block rounded-md py-3 text-base font-medium ${
                  i === 0 ? 'text-primary' : 'text-navy'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pb-2 pt-2">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex w-full justify-center rounded-btn bg-primary px-5 py-3 text-base font-semibold text-white hover:bg-[#4a0fc4]"
            >
              Get a quote
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}