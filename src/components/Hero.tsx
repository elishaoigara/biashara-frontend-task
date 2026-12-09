import mascots from '../assets/mascots.png'
import CheckIcon from './CheckIcon'

const trust = ['Mobile-friendly', 'M-PESA ready', 'Local support']

const floatingCard =
  'absolute hidden whitespace-nowrap rounded-xl bg-white px-4 py-3 text-left shadow-[0_8px_24px_rgba(29,11,69,0.12)] ring-1 ring-line md:block'

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="bg-white">
      <div className="mx-auto grid max-w-[1184px] items-center gap-12 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:py-24">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#FFF0E3] px-3.5 py-1.5 text-sm font-semibold text-[#C2570C]">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            Smart Tech For Business
          </p>

          <h1
            id="hero-heading"
            className="mt-6 text-[34px] font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[48px] xl:text-[60px]"
          >
            Take your business <span className="text-primary">online</span>, the smart way.
          </h1>

          <p className="mx-auto mt-5 max-w-[34rem] text-lg text-muted lg:mx-0">
            Websites, web apps and mobile apps for Kenyan businesses, built fast, ready for M-PESA,
            and supported by a local team.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-btn bg-primary px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#4a0fc4] sm:w-auto"
            >
              Start your project <span aria-hidden="true">→</span>
            </a>
            <a
              href="#work"
              className="inline-flex w-full items-center justify-center rounded-btn border-[1.5px] border-navy px-6 py-3.5 text-base font-semibold text-navy transition-colors hover:bg-lavender sm:w-auto"
            >
              See our work
            </a>
          </div>

          <ul className="mt-7 flex flex-col items-center gap-2.5 sm:flex-row sm:justify-center sm:gap-x-6 lg:justify-start">
            {trust.map((item) => (
              <li key={item} className="flex items-center gap-2 text-[15px] font-medium">
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-[270px] md:w-[340px] lg:ml-auto lg:mr-8 lg:w-[420px]">
          <div aria-hidden="true" className="aspect-square rounded-full bg-lavender" />
          <img
            src={mascots}
            alt="Two friendly fox mascots wearing Biashara Softwares T-shirts"
            className="absolute left-[22%] top-[-4.4%] h-auto w-[56%]"
          />

          <div
            aria-hidden="true"
            className={`${floatingCard} left-[-28%] top-[7.5%] lg:left-[-7.5%]`}
          >
            <p className="flex items-center gap-2 text-sm font-semibold text-navy">
              <span className="size-2 rounded-full bg-accent" />
              Site launched
            </p>
            <p className="text-[13px] text-muted">Kawa House · 2 min ago</p>
          </div>

          <div
            aria-hidden="true"
            className={`${floatingCard} left-[77%] top-[72%] lg:left-[65.7%]`}
          >
            <p className="text-sm font-semibold text-navy">New order via M-PESA</p>
            <p className="text-[13px] text-muted">KES 2,450 · Duka Fresh</p>
          </div>
        </div>
      </div>
    </section>
  )
}