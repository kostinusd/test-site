import { useEffect, useRef } from 'react'

/* ---------------- explosion bus ---------------- */

type ExplosionListener = (x: number, y: number) => void
const listeners = new Set<ExplosionListener>()

/** Fire an explosion at viewport coordinates (defaults to screen centre). */
export function explode(x?: number, y?: number) {
  const cx = x ?? window.innerWidth / 2
  const cy = y ?? window.innerHeight / 2
  listeners.forEach((l) => l(cx, cy))
}

export function explodeFromElement(el: Element | null) {
  if (!el) return explode()
  const r = el.getBoundingClientRect()
  explode(r.left + r.width / 2, r.top + r.height / 2)
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------------- explosion overlay ---------------- */

interface Spark {
  x: number
  y: number
  px: number
  py: number
  vx: number
  vy: number
  life: number
  maxLife: number
  size: number
  hue: number
  trail: boolean
}

interface Ring {
  x: number
  y: number
  r: number
  maxR: number
  life: number
  maxLife: number
  width: number
}

interface Flash {
  x: number
  y: number
  life: number
  maxLife: number
}

interface Smoke {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  life: number
  maxLife: number
}

export function ExplosionCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let sparks: Spark[] = []
    let rings: Ring[] = []
    let flashes: Flash[] = []
    let smoke: Smoke[] = []
    let raf = 0
    let last = 0
    let running = false
    let dpr = 1

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
    }
    resize()
    window.addEventListener('resize', resize)

    const shake = () => {
      if (prefersReducedMotion()) return
      const el = document.getElementById('page-root')
      if (!el) return
      el.classList.remove('screen-shake')
      void el.offsetWidth
      el.classList.add('screen-shake')
      window.setTimeout(() => el.classList.remove('screen-shake'), 280)
    }

    const detonate = (x: number, y: number) => {
      const reduced = prefersReducedMotion()
      const count = reduced ? 40 : 150
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = 180 + Math.random() * 720
        const maxLife = 0.9 + Math.random() * 1.3
        sparks.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 120,
          life: maxLife,
          maxLife,
          size: 1.4 + Math.random() * 3.2,
          hue: 22 + Math.random() * 30,
          trail: Math.random() > 0.25,
        })
      }
      // secondary glitter
      for (let i = 0; i < (reduced ? 10 : 50); i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = 60 + Math.random() * 300
        const maxLife = 1.4 + Math.random() * 1.2
        sparks.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 200,
          life: maxLife,
          maxLife,
          size: 0.8 + Math.random() * 1.4,
          hue: 45 + Math.random() * 10,
          trail: false,
        })
      }
      rings.push({ x, y, r: 4, maxR: Math.max(window.innerWidth, window.innerHeight) * 0.42, life: 0.9, maxLife: 0.9, width: 10 })
      rings.push({ x, y, r: 2, maxR: Math.max(window.innerWidth, window.innerHeight) * 0.26, life: 0.7, maxLife: 0.7, width: 4 })
      flashes.push({ x, y, life: 0.32, maxLife: 0.32 })
      for (let i = 0; i < (reduced ? 0 : 14); i++) {
        const a = Math.random() * Math.PI * 2
        const d = Math.random() * 40
        smoke.push({
          x: x + Math.cos(a) * d,
          y: y + Math.sin(a) * d,
          vx: Math.cos(a) * 60,
          vy: Math.sin(a) * 60 - 30,
          r: 20 + Math.random() * 30,
          life: 1.2 + Math.random() * 0.6,
          maxLife: 1.8,
        })
      }
      shake()
      if (!running) {
        running = true
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      // smoke
      ctx.globalCompositeOperation = 'source-over'
      smoke = smoke.filter((s) => (s.life -= dt) > 0)
      for (const s of smoke) {
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.r += 40 * dt
        const a = Math.max(s.life / s.maxLife, 0) * 0.18
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r)
        g.addColorStop(0, `rgba(255, 170, 80, ${a})`)
        g.addColorStop(1, 'rgba(255, 120, 40, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalCompositeOperation = 'lighter'

      // flash
      flashes = flashes.filter((f) => (f.life -= dt) > 0)
      for (const f of flashes) {
        const t = f.life / f.maxLife
        const radius = 120 + (1 - t) * 260
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, radius)
        g.addColorStop(0, `rgba(255, 250, 230, ${0.95 * t})`)
        g.addColorStop(0.25, `rgba(255, 205, 110, ${0.7 * t})`)
        g.addColorStop(0.6, `rgba(255, 120, 40, ${0.3 * t})`)
        g.addColorStop(1, 'rgba(255, 80, 20, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(f.x, f.y, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      // shockwave rings
      rings = rings.filter((r) => (r.life -= dt) > 0)
      for (const r of rings) {
        const t = 1 - r.life / r.maxLife
        const eased = 1 - Math.pow(1 - t, 3)
        r.r = 4 + (r.maxR - 4) * eased
        const a = (1 - t) * 0.9
        ctx.lineWidth = r.width * (1 - t) + 0.5
        ctx.strokeStyle = `rgba(255, 214, 140, ${a})`
        ctx.shadowColor = 'rgba(255, 180, 80, 0.9)'
        ctx.shadowBlur = 24
        ctx.beginPath()
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2)
        ctx.stroke()
        ctx.shadowBlur = 0
      }

      // sparks
      sparks = sparks.filter((s) => (s.life -= dt) > 0)
      for (const s of sparks) {
        s.px = s.x
        s.py = s.y
        s.vy += 620 * dt // gravity
        const drag = Math.pow(0.28, dt)
        s.vx *= drag
        s.vy *= drag
        s.x += s.vx * dt
        s.y += s.vy * dt
        const t = Math.max(s.life / s.maxLife, 0)
        const flicker = 0.75 + Math.random() * 0.25
        if (s.trail) {
          ctx.strokeStyle = `hsla(${s.hue}, 100%, ${55 + 25 * t}%, ${t * 0.8})`
          ctx.lineWidth = s.size * t
          ctx.lineCap = 'round'
          ctx.beginPath()
          ctx.moveTo(s.px, s.py)
          ctx.lineTo(s.x - s.vx * dt * 2.5, s.y - s.vy * dt * 2.5)
          ctx.stroke()
        }
        ctx.fillStyle = `hsla(${s.hue}, 100%, ${60 + 30 * t}%, ${t * flicker})`
        ctx.shadowColor = `hsla(${s.hue}, 100%, 60%, 0.9)`
        ctx.shadowBlur = 12
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size * (0.4 + 0.6 * t), 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.shadowBlur = 0
      ctx.globalCompositeOperation = 'source-over'

      if (sparks.length || rings.length || flashes.length || smoke.length) {
        raf = requestAnimationFrame(frame)
      } else {
        running = false
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      }
    }

    listeners.add(detonate)
    return () => {
      listeners.delete(detonate)
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[70]" aria-hidden="true" />
}

/* ---------------- hero ambient particles ---------------- */

export function HeroParticles({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const parent = canvas.parentElement
    if (!parent) return

    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let visible = true
    const reduced = prefersReducedMotion()
    const mouse = { x: -9999, y: -9999 }

    interface P {
      x: number
      y: number
      r: number
      vx: number
      vy: number
      a: number
      tw: number
      bokeh: boolean
    }
    let parts: P[] = []

    const resize = () => {
      const rect = parent.getBoundingClientRect()
      w = rect.width
      h = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      const n = Math.round(Math.min(110, Math.max(40, (w * h) / 14000)))
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() > 0.85 ? 6 + Math.random() * 14 : 0.8 + Math.random() * 2,
        vx: (Math.random() - 0.5) * 8,
        vy: -(4 + Math.random() * 14),
        a: 0.25 + Math.random() * 0.6,
        tw: Math.random() * Math.PI * 2,
        bokeh: false,
      }))
      for (const p of parts) p.bokeh = p.r > 4
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(parent)

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
    })
    io.observe(canvas)

    let prev = performance.now()
    const draw = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05)
      prev = now
      if (visible) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.clearRect(0, 0, w, h)
        ctx.globalCompositeOperation = 'lighter'
        const dark = document.documentElement.classList.contains('dark')
        for (const p of parts) {
          if (!reduced) {
            p.x += p.vx * dt
            p.y += p.vy * dt
            p.tw += dt * 2
            const dx = p.x - mouse.x
            const dy = p.y - mouse.y
            const d2 = dx * dx + dy * dy
            if (d2 < 140 * 140 && d2 > 1) {
              const d = Math.sqrt(d2)
              const f = (1 - d / 140) * 40 * dt
              p.x += (dx / d) * f
              p.y += (dy / d) * f
            }
          }
          if (p.y < -20) {
            p.y = h + 20
            p.x = Math.random() * w
          }
          if (p.x < -20) p.x = w + 20
          if (p.x > w + 20) p.x = -20
          const alpha = p.a * (0.6 + 0.4 * Math.sin(p.tw)) * (dark ? 1 : 0.7)
          if (p.bokeh) {
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r)
            g.addColorStop(0, `rgba(240, 200, 130, ${alpha * 0.35})`)
            g.addColorStop(1, 'rgba(240, 200, 130, 0)')
            ctx.fillStyle = g
            ctx.beginPath()
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
            ctx.fill()
          } else {
            ctx.fillStyle = `rgba(236, 196, 120, ${alpha})`
            ctx.shadowColor = 'rgba(236, 196, 120, 0.8)'
            ctx.shadowBlur = 6
            ctx.beginPath()
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
            ctx.fill()
            ctx.shadowBlur = 0
          }
        }
        ctx.globalCompositeOperation = 'source-over'
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={canvasRef} className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true" />
}

/* ---------------- count-up number ---------------- */

export function CountUp({ to, suffix = '', duration = 1800 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fmt = (n: number) => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + suffix
    if (prefersReducedMotion()) {
      el.textContent = fmt(to)
      return
    }
    el.textContent = fmt(0)
    let raf = 0
    let start = 0
    const step = (now: number) => {
      if (!start) start = now
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 4)
      el.textContent = fmt(to * eased)
      if (t < 1) raf = requestAnimationFrame(step)
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        raf = requestAnimationFrame(step)
        io.disconnect()
      }
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, suffix, duration])

  return <span ref={ref}>{new Intl.NumberFormat('ru-RU').format(to) + suffix}</span>
}
