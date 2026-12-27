import { ArrowIcon } from './Icons'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="aurora-orb left-[-8%] top-10 h-56 w-56 bg-[var(--glow)]" />
      <div className="aurora-orb aurora-orb-b right-[-6%] top-24 h-72 w-72 bg-[color-mix(in_srgb,var(--accent-2)_35%,transparent)]" />
      <div className="aurora-orb aurora-orb-c bottom-0 left-1/3 h-48 w-48 bg-[color-mix(in_srgb,var(--accent)_28%,transparent)]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:py-24">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-line bg-elev px-3 py-1 text-xs tracking-[0.18em] text-muted uppercase">
            Цифровая студия полного цикла
          </p>
          <h1 className="font-display text-[2.4rem] leading-[1.05] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[4.15rem]">
            Проектируем продукты, которые остаются в памяти
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted md:text-lg">
            Студия «Аврора» соединяет стратегию, дизайн и инженерию. Мы запускаем бренды, сервисы и
            сайты, в которых каждая деталь работает на ясность.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#контакт"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-[#161410] transition hover:brightness-105"
            >
              Обсудить проект
              <ArrowIcon className="h-4 w-4" />
            </a>
            <a
              href="#работы"
              className="inline-flex items-center justify-center rounded-full border border-line bg-elev px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-accent"
            >
              Смотреть работы
            </a>
          </div>
        </div>

        <div className="relative min-h-[340px]">
          <div className="absolute inset-0 rounded-[2rem] border border-line bg-elev/80 shadow-[var(--shadow)]" />
          <svg viewBox="0 0 520 420" className="relative h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="ribbon" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" />
                <stop offset="100%" stopColor="var(--accent-2)" />
              </linearGradient>
            </defs>
            <path
              d="M40 250c70-120 150-40 210-110 50-58 120-40 190 10"
              fill="none"
              stroke="url(#ribbon)"
              strokeWidth="18"
              strokeLinecap="round"
              opacity="0.9"
            />
            <path
              d="M50 300c80-70 140-20 210-70 60-42 120-20 190 24"
              fill="none"
              stroke="var(--accent-2)"
              strokeWidth="8"
              strokeLinecap="round"
              opacity="0.7"
            />
            <circle cx="392" cy="118" r="18" fill="var(--accent)" />
          </svg>

          <div className="float-card absolute left-5 top-8 w-[58%] rounded-2xl border border-line bg-bg/90 p-4 shadow-[var(--shadow)] backdrop-blur">
            <p className="text-xs tracking-[0.16em] text-muted uppercase">Запуск недели</p>
            <p className="mt-2 font-display text-lg">НордПэй 2.0</p>
            <p className="mt-1 text-sm text-muted">Кабинет выплат стал спокойнее и быстрее.</p>
          </div>
          <div className="float-card float-card-delayed absolute bottom-8 right-5 w-[52%] rounded-2xl border border-line bg-bg/90 p-4 shadow-[var(--shadow)] backdrop-blur">
            <p className="text-xs tracking-[0.16em] text-muted uppercase">Ритм студии</p>
            <p className="mt-2 font-display text-3xl text-accent">12</p>
            <p className="text-sm text-muted">лет собираем ясные цифровые истории</p>
          </div>
        </div>
      </div>
    </section>
  )
}
