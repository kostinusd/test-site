import { useEffect, useRef, useState } from 'react'
import { capabilities, clients, metrics } from '../data/content'
import { useReveal } from '../hooks/useReveal'

function useCountUp(target: number, decimals = 0) {
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [value, setValue] = useState(reduceMotion ? target : 0)
  const ref = useRef<HTMLSpanElement | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node || reduceMotion) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        const start = performance.now()
        const duration = 1100

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - (1 - progress) ** 3
          setValue(Number((target * eased).toFixed(decimals)))
          if (progress < 1) requestAnimationFrame(tick)
        }

        requestAnimationFrame(tick)
        observer.disconnect()
      },
      { threshold: 0.4 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [decimals, reduceMotion, target])

  return { ref, value }
}

function Metric({
  value,
  suffix,
  label,
  decimals = 0,
}: {
  value: number
  suffix: string
  label: string
  decimals?: number
}) {
  const counter = useCountUp(value, decimals)

  return (
    <div className="rounded-[1.5rem] border border-line bg-elev p-6">
      <p className="font-display text-4xl tracking-[-0.04em] md:text-5xl">
        <span ref={counter.ref}>{counter.value.toFixed(decimals)}</span>
        {suffix}
      </p>
      <p className="mt-3 text-sm text-muted">{label}</p>
    </div>
  )
}

export function Capabilities() {
  const ref = useReveal<HTMLElement>()
  const loop = [...clients, ...clients]

  return (
    <section id="возможности" ref={ref} className="reveal border-y border-line bg-elev/40 py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-xs tracking-[0.18em] text-muted uppercase">Возможности</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl tracking-[-0.04em] md:text-5xl">
          Собираем продукт целиком: от смысла до запуска
        </h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <Metric
              key={metric.label}
              value={metric.value}
              suffix={metric.suffix}
              label={metric.label}
              decimals={'decimals' in metric ? metric.decimals : 0}
            />
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {capabilities.map((item, index) => (
            <article key={item.title} className="rounded-[1.5rem] border border-line bg-bg p-6">
              <p className="font-display text-sm text-accent">0{index + 1}</p>
              <h3 className="mt-3 font-display text-2xl tracking-[-0.03em]">{item.title}</h3>
              <p className="mt-3 leading-7 text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-14 overflow-hidden border-y border-line py-4">
        <div className="marquee-track flex w-max gap-10 px-5 text-sm tracking-[0.18em] text-muted uppercase">
          {loop.map((client, index) => (
            <span key={`${client}-${index}`}>{client}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
