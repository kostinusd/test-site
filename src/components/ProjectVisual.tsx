import type { Project } from '../data/content'

type ProjectVisualProps = {
  project: Project
  featured?: boolean
}

export function ProjectVisual({ project, featured = false }: ProjectVisualProps) {
  const height = featured ? 'h-[280px] md:h-[360px]' : 'h-44'

  return (
    <div
      className={`relative overflow-hidden rounded-[1.4rem] border border-line bg-elev ${height}`}
      aria-hidden="true"
    >
      {project.id === 'nordpay' && <NordpayVisual />}
      {project.id === 'taiga' && <TaigaVisual />}
      {project.id === 'bereg' && <BeregVisual />}
      {project.id === 'signal' && <SignalVisual />}
      {project.id === 'lumen' && <LumenVisual />}
      {project.id === 'polyaris' && <PolyarisVisual />}
    </div>
  )
}

function NordpayVisual() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full">
      <rect width="640" height="360" fill="var(--elev)" />
      <rect x="28" y="28" width="180" height="304" rx="22" fill="var(--bg)" />
      <rect x="52" y="56" width="84" height="10" rx="5" fill="var(--accent)" />
      <rect x="52" y="86" width="128" height="8" rx="4" fill="var(--line)" />
      <rect x="52" y="108" width="108" height="8" rx="4" fill="var(--line)" />
      <rect x="52" y="156" width="132" height="64" rx="16" fill="var(--soft)" />
      <rect x="68" y="176" width="72" height="10" rx="5" fill="var(--accent)" />
      <rect x="68" y="194" width="96" height="8" rx="4" fill="var(--muted)" opacity="0.45" />
      <rect x="228" y="28" width="384" height="148" rx="22" fill="var(--bg)" />
      <path
        d="M260 132c36-48 78-18 112-42 34-24 70-8 108-36 28-20 62-8 96 8"
        fill="none"
        stroke="var(--accent-2)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="228" y="196" width="184" height="136" rx="22" fill="var(--bg)" />
      <rect x="432" y="196" width="180" height="136" rx="22" fill="var(--bg)" />
      <circle cx="272" cy="248" r="22" fill="var(--accent)" opacity="0.85" />
      <rect x="308" y="236" width="72" height="10" rx="5" fill="var(--ink)" opacity="0.7" />
      <rect x="308" y="256" width="52" height="8" rx="4" fill="var(--muted)" opacity="0.4" />
      <rect x="456" y="228" width="132" height="12" rx="6" fill="var(--accent-2)" />
      <rect x="456" y="254" width="96" height="10" rx="5" fill="var(--line)" />
      <rect x="456" y="276" width="112" height="10" rx="5" fill="var(--line)" />
    </svg>
  )
}

function TaigaVisual() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full">
      <rect width="640" height="360" fill="#1b241c" />
      <circle cx="500" cy="70" r="90" fill="#e8a05a" opacity="0.28" />
      <path d="M0 250c80-40 140-20 210-48 70-28 120-8 190-30 70-22 140 8 240 36v152H0Z" fill="#243328" />
      <path d="M0 292c90-28 150-8 230-26 80-18 140 10 220-8 70-16 130 10 190 24v78H0Z" fill="#314437" />
      <text
        x="48"
        y="118"
        fill="#f3efe6"
        fontFamily="Unbounded, sans-serif"
        fontSize="54"
        letterSpacing="-2"
      >
        ТАЙГА
      </text>
      <text x="50" y="158" fill="#e8a05a" fontFamily="Manrope, sans-serif" fontSize="18">
        лаборатория полевых наблюдений
      </text>
      <rect x="48" y="188" width="88" height="8" rx="4" fill="#7dccc4" />
    </svg>
  )
}

function BeregVisual() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full">
      <rect width="640" height="360" fill="var(--bg)" />
      <rect x="36" y="36" width="568" height="288" rx="28" fill="var(--elev)" stroke="var(--line)" />
      <rect x="64" y="64" width="120" height="10" rx="5" fill="var(--ink)" opacity="0.75" />
      <rect x="430" y="62" width="64" height="14" rx="7" fill="var(--soft)" />
      <rect x="508" y="62" width="68" height="14" rx="7" fill="var(--accent)" />
      <rect x="64" y="112" width="250" height="180" rx="20" fill="var(--bg)" />
      <path d="M84 250 164 168l52 46 38-28 40 64H84Z" fill="var(--accent-2)" opacity="0.8" />
      <circle cx="250" cy="156" r="16" fill="var(--accent)" />
      <rect x="338" y="120" width="230" height="18" rx="9" fill="var(--ink)" opacity="0.8" />
      <rect x="338" y="154" width="196" height="10" rx="5" fill="var(--muted)" opacity="0.4" />
      <rect x="338" y="176" width="214" height="10" rx="5" fill="var(--muted)" opacity="0.28" />
      <rect x="338" y="214" width="120" height="36" rx="18" fill="var(--accent)" />
    </svg>
  )
}

function SignalVisual() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full">
      <rect width="640" height="360" fill="#14110e" />
      <rect x="40" y="48" width="250" height="264" rx="24" fill="#221c18" />
      <rect x="310" y="48" width="290" height="124" rx="24" fill="#221c18" />
      <rect x="310" y="188" width="290" height="124" rx="24" fill="#221c18" />
      <circle cx="165" cy="168" r="58" fill="none" stroke="#e8a05a" strokeWidth="10" />
      <circle cx="165" cy="168" r="28" fill="#7dccc4" />
      <rect x="338" y="84" width="160" height="16" rx="8" fill="#e8a05a" />
      <rect x="338" y="114" width="210" height="10" rx="5" fill="#f3efe6" opacity="0.28" />
      <rect x="338" y="228" width="120" height="16" rx="8" fill="#7dccc4" />
      <rect x="338" y="258" width="188" height="10" rx="5" fill="#f3efe6" opacity="0.28" />
    </svg>
  )
}

function LumenVisual() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full">
      <rect width="640" height="360" fill="var(--elev)" />
      <rect x="196" y="24" width="248" height="312" rx="36" fill="var(--bg)" stroke="var(--line)" />
      <rect x="286" y="40" width="68" height="8" rx="4" fill="var(--line)" />
      <rect x="220" y="72" width="200" height="72" rx="20" fill="var(--soft)" />
      <rect x="240" y="92" width="96" height="12" rx="6" fill="var(--accent)" />
      <rect x="240" y="114" width="140" height="8" rx="4" fill="var(--muted)" opacity="0.4" />
      <rect x="220" y="164" width="200" height="44" rx="16" fill="var(--elev)" />
      <rect x="220" y="220" width="200" height="44" rx="16" fill="var(--elev)" />
      <rect x="220" y="276" width="200" height="36" rx="18" fill="var(--accent-2)" />
      <circle cx="96" cy="96" r="28" fill="var(--accent)" opacity="0.25" />
      <circle cx="544" cy="260" r="40" fill="var(--accent-2)" opacity="0.2" />
    </svg>
  )
}

function PolyarisVisual() {
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full">
      <rect width="640" height="360" fill="var(--bg)" />
      <rect x="32" y="32" width="576" height="64" rx="20" fill="var(--elev)" />
      <rect x="56" y="56" width="110" height="16" rx="8" fill="var(--ink)" opacity="0.8" />
      <rect x="32" y="116" width="180" height="212" rx="22" fill="var(--elev)" />
      <rect x="228" y="116" width="180" height="212" rx="22" fill="var(--elev)" />
      <rect x="424" y="116" width="184" height="212" rx="22" fill="var(--elev)" />
      <text x="56" y="176" fill="var(--accent)" fontFamily="Unbounded, sans-serif" fontSize="28">
        18
      </text>
      <text x="252" y="176" fill="var(--accent-2)" fontFamily="Unbounded, sans-serif" fontSize="28">
        42
      </text>
      <text x="448" y="176" fill="var(--ink)" fontFamily="Unbounded, sans-serif" fontSize="28">
        7
      </text>
      <rect x="56" y="204" width="120" height="10" rx="5" fill="var(--line)" />
      <rect x="252" y="204" width="120" height="10" rx="5" fill="var(--line)" />
      <rect x="448" y="204" width="120" height="10" rx="5" fill="var(--line)" />
      <rect x="56" y="232" width="88" height="8" rx="4" fill="var(--muted)" opacity="0.35" />
      <rect x="252" y="232" width="88" height="8" rx="4" fill="var(--muted)" opacity="0.35" />
      <rect x="448" y="232" width="88" height="8" rx="4" fill="var(--muted)" opacity="0.35" />
    </svg>
  )
}
