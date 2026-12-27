import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import type { FormEvent, MouseEvent as ReactMouseEvent, ReactNode } from 'react'
import { HeroArt, PropertyArt } from './Art'
import { categories, formatPrice, properties } from './data'
import type { Category, Property } from './data'
import { CountUp, ExplosionCanvas, HeroParticles, explodeFromElement } from './effects'

type Theme = 'light' | 'dark'

const NAV = [
  { href: '#catalog', label: 'Объекты' },
  { href: '#services', label: 'Услуги' },
  { href: '#process', label: 'Как проходит сделка' },
  { href: '#faq', label: 'Вопросы' },
  { href: '#contact', label: 'Контакты' },
]

/* ---------------- hooks & small helpers ---------------- */

function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem('atelier-theme', theme)
    } catch {
      /* storage unavailable */
    }
  }, [theme])
  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  return [theme, toggle]
}

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.classList.add('is-visible')
            io.disconnect()
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ ['--reveal-delay' as string]: `${delay}ms` }}>
      {children}
    </div>
  )
}

function useLockBody(locked: boolean) {
  useEffect(() => {
    if (!locked) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [locked])
}

const Icon = {
  sun: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ),
  moon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  ),
  arrow: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  close: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
  search: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  ),
  check: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  ),
  menu: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
}

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label="Ателье Недвижимости — на главную">
      <svg width="36" height="36" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="var(--ink)" />
        <path d="M14 46V26l18-12 18 12v20" fill="none" stroke="var(--gold)" strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M27 46V34h10v12" fill="none" stroke="var(--gold)" strokeWidth="3.2" strokeLinejoin="round" />
      </svg>
      <span className="leading-none">
        <span className="font-display block text-[1.35rem] font-semibold tracking-wide">Ателье</span>
        <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-muted">Недвижимости</span>
      </span>
    </a>
  )
}

function Badge({ badge }: { badge: Property['badge'] }) {
  const styles: Record<Property['badge'], string> = {
    Эксклюзив: 'bg-accent text-on-accent',
    Новинка: 'bg-surface text-ink border border-line',
    Сдано: 'bg-ink/80 text-page',
  }
  return (
    <span
      className={`rounded-full px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] backdrop-blur ${styles[badge]}`}
      style={badge === 'Сдано' ? { background: 'color-mix(in srgb, var(--ink) 82%, transparent)', color: 'var(--bg)' } : undefined}
    >
      {badge}
    </span>
  )
}

/* ---------------- Header ---------------- */

function Header({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${scrolled || open ? 'border-line' : 'border-transparent'}`}
      style={{ background: 'color-mix(in srgb, var(--bg) 86%, transparent)', backdropFilter: 'blur(14px)' }}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Основная навигация">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-muted transition-colors hover:text-ink">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-[var(--accent)] hover:text-accent"
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          >
            {theme === 'dark' ? Icon.sun : Icon.moon}
          </button>
          <a href="#contact" className="btn btn-primary hidden !py-3 sm:inline-flex">
            Записаться на просмотр
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? Icon.close : Icon.menu}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" className="animate-fade border-t border-line px-5 pb-5 pt-3 lg:hidden" aria-label="Мобильная навигация">
          <ul className="flex flex-col">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 text-base font-medium">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary mt-4 w-full sm:hidden">
            Записаться на просмотр
          </a>
        </nav>
      )}
    </header>
  )
}

/* ---------------- Hero ---------------- */

function Hero({ onBoom }: { onBoom?: () => void }) {
  const metrics = [
    { to: 240, suffix: '+', label: 'объектов в базе' },
    { to: 14, suffix: '', label: 'лет на рынке' },
    { to: 1100, suffix: '', label: 'закрытых сделок' },
  ]
  return (
    <section id="top" className="relative overflow-hidden">
      <HeroParticles />
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--accent-soft), transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 md:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24">
        <div className="hero-rise">
          <p className="eyebrow">Премиальная недвижимость · Москва</p>
          <h1 className="font-display mt-6 text-[2.9rem] font-medium leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.6rem]">
            Дома, в которых <em className="text-shimmer italic">хочется</em> остаться
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Подбираем квартиры, пентхаусы, загородные резиденции и коммерческие особняки — с проверкой документов,
            закрытыми показами и сопровождением сделки до ключей.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#catalog" className="btn btn-primary">
              Смотреть подборку {Icon.arrow}
            </a>
            <a href="#contact" className="btn btn-ghost">
              Записаться на просмотр
            </a>
            <button
              type="button"
              className="btn btn-boom"
              onClick={(e) => {
                explodeFromElement(e.currentTarget)
                onBoom?.()
              }}
            >
              <span className="boom-icon" aria-hidden="true">💥</span> Запустить взрыв
            </button>
          </div>
          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-7">
            {metrics.map((m) => (
              <div key={m.label}>
                <dt className="sr-only">{m.label}</dt>
                <dd className="font-display text-4xl font-semibold leading-none sm:text-5xl"><CountUp to={m.to} suffix={m.suffix} /></dd>
                <dd className="mt-2 text-xs leading-snug text-muted sm:text-sm">{m.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="hero-rise relative mx-auto w-full max-w-md lg:max-w-none" style={{ animationDelay: '150ms' }}>
          <div className="float-slow">
          <HeroArt className="h-auto w-full" />
          </div>
          <div className="card shadow-luxe absolute bottom-6 left-0 hidden px-5 py-4 sm:block lg:-left-6">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-accent">Объект недели</p>
            <p className="font-display mt-1 text-xl font-semibold">Пентхаус на Пресне</p>
            <p className="text-sm text-muted">214 м² · терраса 60 м²</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function handleTiltMove(e: ReactMouseEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width
  const py = (e.clientY - r.top) / r.height
  el.style.setProperty('--mx', `${px * 100}%`)
  el.style.setProperty('--my', `${py * 100}%`)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rx = (0.5 - py) * 10
  const ry = (px - 0.5) * 12
  el.classList.add('is-tilting')
  el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`
}

function handleTiltLeave(e: ReactMouseEvent<HTMLElement>) {
  const el = e.currentTarget
  el.classList.remove('is-tilting')
  el.style.transform = ''
}

/* ---------------- Catalog ---------------- */

type PriceFilter = 'any' | 'lt200' | '200to350' | 'gt350'
type RoomsFilter = 'any' | '2' | '3' | '4plus'

function Catalog({ onOpen, onBook }: { onOpen: (p: Property) => void; onBook: (p: Property) => void }) {
  const [tab, setTab] = useState<Category | 'all'>('all')
  const [query, setQuery] = useState('')
  const [price, setPrice] = useState<PriceFilter>('any')
  const [rooms, setRooms] = useState<RoomsFilter>('any')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return properties.filter((p) => {
      if (tab !== 'all' && p.category !== tab) return false
      if (q && !`${p.title} ${p.district} ${p.address} ${p.categoryLabel}`.toLowerCase().includes(q)) return false
      if (price === 'lt200' && p.price >= 200_000_000) return false
      if (price === '200to350' && (p.price < 200_000_000 || p.price > 350_000_000)) return false
      if (price === 'gt350' && p.price <= 350_000_000) return false
      if (rooms !== 'any') {
        if (p.rooms === null) return false
        if (rooms === '2' && p.rooms !== 2) return false
        if (rooms === '3' && p.rooms !== 3) return false
        if (rooms === '4plus' && p.rooms < 4) return false
      }
      return true
    })
  }, [tab, query, price, rooms])

  const reset = () => {
    setTab('all')
    setQuery('')
    setPrice('any')
    setRooms('any')
  }
  const hasFilters = tab !== 'all' || query !== '' || price !== 'any' || rooms !== 'any'

  return (
    <section id="catalog" className="bg-soft py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Каталог</p>
            <h2 className="font-display mt-4 text-4xl font-medium leading-tight sm:text-5xl">Подборка объектов</h2>
          </div>
          <p className="max-w-md text-muted">
            Небольшая часть нашей базы: объекты, которые мы готовы показать уже на этой неделе. Все цены указаны в рублях.
          </p>
        </Reveal>

        <Reveal delay={80} className="mt-10">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Категории объектов">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={tab === c.id}
                className="chip"
                onClick={() => setTab(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="card mt-4 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
            <label className="relative block">
              <span className="sr-only">Поиск по названию или району</span>
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">{Icon.search}</span>
              <input
                type="search"
                className="field !pl-11"
                placeholder="Район, улица или название"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <label className="block">
              <span className="sr-only">Цена</span>
              <select className="field" value={price} onChange={(e) => setPrice(e.target.value as PriceFilter)}>
                <option value="any">Цена: любая</option>
                <option value="lt200">До 200 млн ₽</option>
                <option value="200to350">200–350 млн ₽</option>
                <option value="gt350">Более 350 млн ₽</option>
              </select>
            </label>
            <label className="block">
              <span className="sr-only">Количество комнат</span>
              <select className="field" value={rooms} onChange={(e) => setRooms(e.target.value as RoomsFilter)}>
                <option value="any">Комнаты: любые</option>
                <option value="2">2 комнаты</option>
                <option value="3">3 комнаты</option>
                <option value="4plus">4 и более</option>
              </select>
            </label>
            <button type="button" className="btn btn-ghost" onClick={reset} disabled={!hasFilters} style={{ opacity: hasFilters ? 1 : 0.5 }}>
              Сбросить
            </button>
          </div>
          <p className="mt-4 text-sm text-muted" aria-live="polite">
            Найдено объектов: <span className="font-semibold text-ink">{filtered.length}</span>
          </p>
        </Reveal>

        {filtered.length === 0 ? (
          <div className="card mt-6 px-6 py-16 text-center">
            <p className="font-display text-3xl">По этим параметрам ничего не нашлось</p>
            <p className="mt-2 text-muted">Попробуйте изменить фильтры или оставьте заявку — подберём варианты из закрытой базы.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" className="btn btn-ghost" onClick={reset}>
                Сбросить фильтры
              </button>
              <a href="#contact" className="btn btn-primary">
                Оставить заявку
              </a>
            </div>
          </div>
        ) : (
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <li key={p.id}>
                <Reveal delay={(i % 3) * 90} className="h-full">
                  <article
                      className="card card-hover tilt group relative flex h-full flex-col overflow-hidden"
                      onMouseMove={handleTiltMove}
                      onMouseLeave={handleTiltLeave}
                    >
                    <button
                      type="button"
                      onClick={() => onOpen(p)}
                      className="relative block aspect-[4/3] w-full overflow-hidden text-left"
                      aria-label={`Подробнее: ${p.title}`}
                    >
                      <PropertyArt kind={p.art} label={`Иллюстрация: ${p.title}`} className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]" />
                      <span className="absolute left-4 top-4">
                        <Badge badge={p.badge} />
                      </span>
                      <span className="absolute bottom-4 left-4 rounded-full bg-surface/90 px-3 py-1 text-xs font-medium backdrop-blur">
                        {p.categoryLabel}
                      </span>
                    </button>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{p.district}</p>
                      <h3 className="font-display mt-2 text-[1.65rem] font-semibold leading-tight">
                        <button type="button" onClick={() => onOpen(p)} className="text-left hover:text-accent">
                          {p.title}
                        </button>
                      </h3>
                      <p className="mt-1 text-sm text-muted">{p.address}</p>
                      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                        <li>{p.area} м²</li>
                        <li aria-hidden="true">·</li>
                        <li>{p.roomsLabel}</li>
                        <li aria-hidden="true">·</li>
                        <li>{p.detailLabel}</li>
                      </ul>
                      <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-5 [margin-top:1.5rem]">
                        <p className="text-lg font-semibold">{formatPrice(p.price)}</p>
                        <div className="flex gap-2">
                          <button type="button" onClick={() => onOpen(p)} className="btn btn-ghost !px-4 !py-2.5 text-sm">
                            Подробнее
                          </button>
                          {p.badge !== 'Сдано' && (
                            <button
                              type="button"
                              onClick={() => onBook(p)}
                              className="btn btn-primary !px-4 !py-2.5 text-sm"
                              aria-label={`Записаться на просмотр: ${p.title}`}
                            >
                              Просмотр
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                      <span className="tilt-glare" aria-hidden="true" />
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

/* ---------------- Modal ---------------- */

function PropertyModal({ property, onClose, onBook }: { property: Property; onClose: () => void; onBook: (p: Property) => void }) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  useLockBody(true)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  const sold = property.badge === 'Сдано'

  return (
    <div className="animate-fade fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6" role="presentation">
      <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="animate-pop relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-surface shadow-luxe sm:rounded-3xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-surface/90 text-ink shadow-sm backdrop-blur hover:text-accent"
          aria-label="Закрыть"
        >
          {Icon.close}
        </button>
        <div className="grid md:grid-cols-[1fr_1.1fr]">
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-full">
            <PropertyArt kind={property.art} label={`Иллюстрация: ${property.title}`} className="absolute inset-0 h-full w-full" />
            <span className="absolute left-4 top-4">
              <Badge badge={property.badge} />
            </span>
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {property.categoryLabel} · {property.district}
            </p>
            <h3 id={titleId} className="font-display mt-2 text-3xl font-semibold leading-tight sm:text-4xl">
              {property.title}
            </h3>
            <p className="mt-1 text-sm text-muted">{property.address}</p>
            <p className="mt-4 text-2xl font-semibold">{formatPrice(property.price)}</p>
            <p className="mt-4 leading-relaxed text-muted">{property.description}</p>

            <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
              {property.specs.map((s) => (
                <div key={s.label} className="rounded-xl bg-surface-2 px-3 py-2.5">
                  <dt className="text-[0.7rem] uppercase tracking-wider text-muted">{s.label}</dt>
                  <dd className="mt-0.5 text-sm font-semibold">{s.value}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {property.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">{Icon.check}</span>
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" className="btn btn-primary" onClick={() => onBook(property)}>
                {sold ? 'Подобрать похожий объект' : 'Записаться на просмотр этого объекта'}
              </button>
              <button type="button" className="btn btn-ghost" onClick={onClose}>
                Закрыть
              </button>
            </div>
            <p className="mt-4 text-xs text-muted">Демонстрационные данные: характеристики и цены приведены для примера.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Services & process ---------------- */

const SERVICES = [
  {
    title: 'Закрытая база объектов',
    text: 'Доступ к квартирам и домам, которые не публикуются в открытых источниках.',
    icon: 'M4 11l8-7 8 7v9H4z M10 20v-6h4v6',
  },
  {
    title: 'Юридическая проверка',
    text: 'Проверяем историю объекта, собственников, обременения и чистоту сделки.',
    icon: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4',
  },
  {
    title: 'Персональный брокер',
    text: 'Один эксперт ведёт вас от первого звонка до передачи ключей.',
    icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4 3.6-7 8-7s8 3 8 7',
  },
  {
    title: 'Оценка и аналитика',
    text: 'Сравниваем цены, динамику района и потенциал объекта для инвестиций.',
    icon: 'M4 19h16 M6 16l4-5 4 3 5-7',
  },
  {
    title: 'Ипотека и расчёты',
    text: 'Помогаем с ипотекой, безопасными расчётами и аккредитивами.',
    icon: 'M3 7h18v11H3z M3 10h18 M7 15h4',
  },
  {
    title: 'Сопровождение после сделки',
    text: 'Помогаем с приёмкой, ремонтом и управлением недвижимостью.',
    icon: 'M12 3v3 M12 18v3 M3 12h3 M18 12h3 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  },
]

function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Сервис</p>
          <h2 className="font-display mt-4 text-4xl font-medium leading-tight sm:text-5xl">Почему выбирают нас</h2>
          <p className="mt-4 text-lg text-muted">
            Мы работаем как ателье: внимательно, точно и под конкретного клиента. Каждая сделка — индивидуальный проект.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={(i % 3) * 90} className="h-full">
                <div className="card card-hover h-full p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={s.icon} />
                    </svg>
                  </span>
                  <h3 className="font-display mt-5 text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const STEPS = [
  { title: 'Знакомство и запрос', text: 'Обсуждаем ваши цели, бюджет и пожелания к району и объекту.' },
  { title: 'Подбор и показы', text: 'Готовим короткую подборку и организуем закрытые просмотры в удобное время.' },
  { title: 'Проверка и переговоры', text: 'Проводим юридическую проверку, согласуем цену и условия сделки.' },
  { title: 'Сделка и ключи', text: 'Сопровождаем подписание, расчёты, регистрацию и передачу ключей.' },
]

function Process() {
  return (
    <section id="process" className="bg-soft py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Процесс</p>
          <h2 className="font-display mt-4 text-4xl font-medium leading-tight sm:text-5xl">Как проходит сделка</h2>
        </Reveal>
        <ol className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
          <div className="absolute left-6 top-0 hidden h-px w-[calc(100%-3rem)] md:block" style={{ background: 'var(--line)' }} aria-hidden="true" />
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative">
              <Reveal delay={i * 110}>
                <div className="flex gap-5 md:block">
                  <span
                    className="font-display relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border text-xl font-semibold"
                    style={{ borderColor: 'var(--accent)', background: 'var(--bg)', color: 'var(--accent)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="md:mt-6">
                    <h3 className="font-display text-2xl font-semibold">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */

const FAQ = [
  {
    q: 'Сколько стоят ваши услуги?',
    a: 'Стоимость зависит от типа объекта и объёма сопровождения. Первая консультация и подбор бесплатны — условия комиссии фиксируем в договоре до начала работы.',
  },
  {
    q: 'Можно ли посмотреть объект в выходные или вечером?',
    a: 'Да, показы организуем в удобное для вас время, включая вечера и выходные. Для закрытых объектов согласуем время с собственником.',
  },
  {
    q: 'Как вы проверяете юридическую чистоту объекта?',
    a: 'Изучаем выписки из реестра, историю переходов права, наличие обременений, арестов и судебных споров, а также проверяем полномочия продавца.',
  },
  {
    q: 'Помогаете ли вы с ипотекой?',
    a: 'Да, у нас есть партнёрские банки. Поможем подобрать программу, собрать документы и получить одобрение на выгодных условиях.',
  },
  {
    q: 'Работаете ли вы с иногородними покупателями?',
    a: 'Да. Проводим онлайн-показы по видеосвязи, а документы можно оформить дистанционно по нотариальной доверенности.',
  },
]

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="eyebrow">FAQ</p>
          <h2 className="font-display mt-4 text-4xl font-medium leading-tight sm:text-5xl">Частые вопросы</h2>
          <p className="mt-4 text-muted">Не нашли ответ? Оставьте заявку — перезвоним и всё расскажем.</p>
        </Reveal>
        <Reveal delay={100}>
          <div className="divide-y divide-[var(--line)] border-y border-line">
            {FAQ.map((item, i) => {
              const isOpen = open === i
              return (
                <div key={item.q}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-button-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      <span className="font-display text-xl font-semibold sm:text-2xl">{item.q}</span>
                      <span
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-accent transition-transform duration-300"
                        style={{ transform: isOpen ? 'rotate(45deg)' : 'none' }}
                        aria-hidden="true"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    className="grid transition-[grid-template-rows] duration-300 ease-out"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-12 leading-relaxed text-muted">{item.a}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- Contact form ---------------- */

interface BookingPrefill {
  interest: string
  comment: string
  nonce: number
}

interface FormState {
  name: string
  contact: string
  interest: string
  comment: string
}

type Errors = Partial<Record<keyof FormState, string>>

const INTERESTS = ['Подбор недвижимости', ...properties.map((p) => p.title), 'Продажа моего объекта', 'Другое']

function validate(f: FormState): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Укажите имя — минимум 2 символа'
  const c = f.contact.trim()
  const digits = c.replace(/\D/g, '')
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c)
  if (!c) e.contact = 'Укажите телефон или e-mail'
  else if (!isEmail && (digits.length < 10 || digits.length > 15)) e.contact = 'Введите корректный телефон (от 10 цифр) или e-mail'
  if (!f.interest) e.interest = 'Выберите, что вас интересует'
  if (f.comment.length > 600) e.comment = 'Комментарий не длиннее 600 символов'
  return e
}

function Contact({ prefill, onSuccess }: { prefill: BookingPrefill | null; onSuccess?: () => void }) {
  const [form, setForm] = useState<FormState>({ name: '', contact: '', interest: '', comment: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [touched, setTouched] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!prefill) return
    setForm((f) => ({ ...f, interest: prefill.interest, comment: prefill.comment }))
    setSubmitted(false)
    setErrors({})
    const t = window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 600)
    return () => window.clearTimeout(t)
  }, [prefill])

  const update = (key: keyof FormState, value: string) => {
    const next = { ...form, [key]: value }
    setForm(next)
    if (touched) setErrors(validate(next))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      setSubmitted(true)
      onSuccess?.()
    }
  }

  return (
    <section id="contact" className="bg-soft py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">Заявка</p>
          <h2 className="font-display mt-4 text-4xl font-medium leading-tight sm:text-5xl">Запись на просмотр</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Оставьте контакты — персональный брокер свяжется с вами в течение рабочего дня, уточнит детали и предложит удобное время показа.
          </p>
          <ul className="mt-8 space-y-4">
            {['Бесплатная консультация и подбор', 'Закрытые показы без посторонних', 'Конфиденциальность ваших данных'].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-accent-soft text-accent">{Icon.check}</span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <div className="card shadow-luxe p-6 sm:p-9">
            {submitted ? (
              <div className="animate-pop py-8 text-center" role="status" aria-live="polite">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent-soft text-accent">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <h3 className="font-display mt-6 text-3xl font-semibold">Спасибо, {form.name.trim()}!</h3>
                <p className="mx-auto mt-3 max-w-md text-muted">
                  Заявка принята. Мы свяжемся с вами по контакту <span className="font-semibold text-ink">{form.contact.trim()}</span> и согласуем время просмотра.
                </p>
                <p className="mt-2 text-xs text-muted">Это демонстрационная форма: данные никуда не отправляются.</p>
                <button
                  type="button"
                  className="btn btn-ghost mt-7"
                  onClick={() => {
                    setSubmitted(false)
                    setTouched(false)
                    setForm({ name: '', contact: '', interest: '', comment: '' })
                  }}
                >
                  Отправить ещё одну заявку
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="f-name" className="mb-1.5 block text-sm font-medium">
                      Имя <span className="text-accent">*</span>
                    </label>
                    <input
                      ref={nameRef}
                      id="f-name"
                      className="field"
                      autoComplete="name"
                      placeholder="Как к вам обращаться"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'e-name' : undefined}
                    />
                    {errors.name && (
                      <p id="e-name" className="field-error">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="f-contact" className="mb-1.5 block text-sm font-medium">
                      Телефон или e-mail <span className="text-accent">*</span>
                    </label>
                    <input
                      id="f-contact"
                      className="field"
                      autoComplete="tel"
                      placeholder="+7 (___) ___-__-__"
                      value={form.contact}
                      onChange={(e) => update('contact', e.target.value)}
                      aria-invalid={!!errors.contact}
                      aria-describedby={errors.contact ? 'e-contact' : undefined}
                    />
                    {errors.contact && (
                      <p id="e-contact" className="field-error">
                        {errors.contact}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="f-interest" className="mb-1.5 block text-sm font-medium">
                    Что вас интересует <span className="text-accent">*</span>
                  </label>
                  <select
                    id="f-interest"
                    className="field"
                    value={form.interest}
                    onChange={(e) => update('interest', e.target.value)}
                    aria-invalid={!!errors.interest}
                    aria-describedby={errors.interest ? 'e-interest' : undefined}
                  >
                    <option value="">Выберите вариант</option>
                    {INTERESTS.map((i) => (
                      <option key={i} value={i}>
                        {i}
                      </option>
                    ))}
                  </select>
                  {errors.interest && (
                    <p id="e-interest" className="field-error">
                      {errors.interest}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="f-comment" className="mb-1.5 block text-sm font-medium">
                    Комментарий
                  </label>
                  <textarea
                    id="f-comment"
                    className="field min-h-28 resize-y"
                    placeholder="Удобное время для звонка, пожелания к объекту"
                    value={form.comment}
                    onChange={(e) => update('comment', e.target.value)}
                    aria-invalid={!!errors.comment}
                    aria-describedby={errors.comment ? 'e-comment' : undefined}
                  />
                  {errors.comment && (
                    <p id="e-comment" className="field-error">
                      {errors.comment}
                    </p>
                  )}
                </div>
                <button type="submit" className="btn btn-primary w-full sm:w-auto sm:justify-self-start">
                  Отправить заявку {Icon.arrow}
                </button>
                <p className="text-xs leading-relaxed text-muted">
                  Нажимая кнопку, вы соглашаетесь на обработку персональных данных. Форма демонстрационная — данные не отправляются на сервер.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- Footer ---------------- */

function Footer() {
  return (
    <footer className="border-t border-line py-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            Сайт-визитка агентства премиальной недвижимости. Все объекты, цены и контакты на этой странице — демонстрационные данные для примера.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Контакты (пример)</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href="tel:+74950000000" className="hover:text-accent">
                +7 (495) 000-00-00
              </a>
            </li>
            <li>
              <a href="mailto:hello@example.com" className="hover:text-accent">
                hello@example.com
              </a>
            </li>
            <li className="text-muted">Москва, ул. Примерная, д. 1 (демо-адрес)</li>
            <li className="text-muted">Ежедневно, 9:00–21:00</li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Разделы</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-muted hover:text-accent">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-2 border-t border-line px-5 pt-6 text-xs text-muted sm:flex-row sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} Ателье Недвижимости · демонстрационный проект</p>
        <p>Информация на сайте не является публичной офертой</p>
      </div>
    </footer>
  )
}

/* ---------------- App ---------------- */

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const [selected, setSelected] = useState<Property | null>(null)
  const [prefill, setPrefill] = useState<BookingPrefill | null>(null)

  const closeModal = useCallback(() => setSelected(null), [])

  const book = useCallback((p: Property) => {
    const sold = p.badge === 'Сдано'
    setPrefill({
      interest: sold ? 'Подбор недвижимости' : p.title,
      comment: sold
        ? `Интересуют объекты, похожие на «${p.title}» (${p.district}).`
        : `Хочу записаться на просмотр объекта «${p.title}» (${p.district}).`,
      nonce: Date.now(),
    })
    setSelected(null)
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }, [])

  return (
    <div id="page-root" className="min-h-screen bg-page text-ink">
      <div className="aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <a
        href="#catalog"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-surface focus:px-4 focus:py-2"
      >
        Перейти к объектам
      </a>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Catalog onOpen={setSelected} onBook={book} />
        <Services />
        <Process />
        <Faq />
        <Contact
          prefill={prefill}
          onSuccess={() => {
            const form = document.getElementById('contact')
            window.setTimeout(() => explodeFromElement(form?.querySelector('[role="status"]') ?? form), 120)
          }}
        />
      </main>
      <Footer />
      {selected && <PropertyModal property={selected} onClose={closeModal} onBook={book} />}
      <ExplosionCanvas />
    </div>
  )
}
