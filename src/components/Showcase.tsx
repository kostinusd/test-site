import { useMemo, useState } from 'react'
import { filters, projects, type ProjectCategory } from '../data/content'
import { useReveal } from '../hooks/useReveal'
import { ProjectVisual } from './ProjectVisual'

export function Showcase() {
  const ref = useReveal<HTMLElement>()
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all')
  const [activeId, setActiveId] = useState(projects[0]?.id ?? '')

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  )

  const active = visible.find((project) => project.id === activeId) ?? visible[0] ?? projects[0]

  return (
    <section id="работы" ref={ref} className="reveal mx-auto max-w-6xl px-5 py-20 md:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs tracking-[0.18em] text-muted uppercase">Витрина</p>
          <h2 className="mt-3 font-display text-3xl tracking-[-0.04em] md:text-5xl">Работы, в которых слышен характер</h2>
        </div>
        <p className="max-w-md text-muted">
          Выберите направление и откройте проект: превью, задача и результат собраны в одной карточке.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Фильтр проектов">
        {filters.map((item) => {
          const selected = filter === item.id
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                selected
                  ? 'border-ink bg-ink text-[var(--bg)]'
                  : 'border-line bg-elev text-muted hover:border-accent hover:text-ink'
              }`}
              onClick={() => {
                setFilter(item.id)
                const next =
                  item.id === 'all'
                    ? projects[0]
                    : projects.find((project) => project.category === item.id)
                if (next) setActiveId(next.id)
              }}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      {active && (
        <article className="mt-8 grid gap-6 rounded-[2rem] border border-line bg-elev p-4 md:grid-cols-[1.15fr_0.85fr] md:p-6">
          <ProjectVisual project={active} featured />
          <div className="flex flex-col justify-center px-2 py-2 md:px-4">
            <p className="text-xs tracking-[0.16em] text-muted uppercase">
              {active.categoryLabel} · {active.year}
            </p>
            <h3 className="mt-3 font-display text-3xl tracking-[-0.04em]">{active.title}</h3>
            <p className="mt-4 leading-7 text-muted">{active.summary}</p>
            <p className="mt-5 text-sm font-semibold text-accent-2">{active.result}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {active.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => {
          const selected = project.id === active?.id
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveId(project.id)}
              className={`rounded-[1.5rem] border p-3 text-left transition ${
                selected ? 'border-accent bg-elev shadow-[var(--shadow)]' : 'border-line bg-elev/70 hover:border-accent'
              }`}
            >
              <ProjectVisual project={project} />
              <div className="px-2 pb-2 pt-4">
                <p className="text-xs tracking-[0.14em] text-muted uppercase">{project.categoryLabel}</p>
                <p className="mt-1 font-display text-xl">{project.title}</p>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
