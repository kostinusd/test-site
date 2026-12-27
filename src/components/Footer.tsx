import { navItems } from '../data/content'
import { LogoMark } from './Icons'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-3">
          <LogoMark className="h-9 w-9 text-ink" />
          <div>
            <p className="font-display text-sm tracking-[0.16em] uppercase">Аврора</p>
            <p className="text-sm text-muted">Цифровая студия. Тестовый сайт.</p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-5 text-sm text-muted" aria-label="Навигация в подвале">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
        <p className="text-sm text-muted">© 2026 Студия Аврора</p>
      </div>
    </footer>
  )
}
