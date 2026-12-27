import { useEffect, useState } from 'react'
import { navItems } from '../data/content'
import type { Theme } from '../hooks/useTheme'
import { CloseIcon, LogoMark, MenuIcon, MoonIcon, SunIcon } from './Icons'

type HeaderProps = {
  theme: Theme
  onToggleTheme: () => void
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[var(--header)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <LogoMark className="h-10 w-10 text-ink" />
          <span className="font-display text-sm tracking-[0.18em] uppercase">Аврора</span>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-muted md:flex" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-elev text-ink transition hover:border-accent"
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
          >
            {theme === 'dark' ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
          </button>
          <a
            href="#контакт"
            className="hidden rounded-full bg-ink px-4 py-2.5 text-sm text-[var(--bg)] transition hover:opacity-90 md:inline-flex"
          >
            Обсудить проект
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-elev md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-line bg-bg px-5 py-6 md:hidden">
          <nav className="flex flex-col gap-4 text-lg" aria-label="Мобильная навигация">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a
              href="#контакт"
              className="mt-2 inline-flex w-fit rounded-full bg-ink px-4 py-2.5 text-sm text-[var(--bg)]"
              onClick={() => setOpen(false)}
            >
              Обсудить проект
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
