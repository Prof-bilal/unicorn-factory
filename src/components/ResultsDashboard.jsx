import { useMemo } from 'react'
import {
  Target, Wrench, Users, Bot, Banknote, ChartLine, Quote,
  ShieldCheck, AlertTriangle, BadgeCheck, XCircle, Sparkles,
} from 'lucide-react'

const VERDICT_ICON = { good: BadgeCheck, mid: AlertTriangle, bad: XCircle }

export function StartupLogo({ name, size = 64 }) {
  const { initials, hue, shape } = useMemo(() => {
    const clean = name.replace(/[^a-zA-Z]/g, '')
    const hash = [...name].reduce((a, c) => a + c.charCodeAt(0), 0)
    const words = name.split(/[^a-zA-Z]+/).filter(Boolean)
    const ini = words.length >= 2
      ? (words[0][0] + words[1][0]).toUpperCase()
      : clean.slice(0, 2).toUpperCase()
    return {
      initials: ini || 'U',
      hue: hash % 360,
      shape: hash % 3,
    }
  }, [name])

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0">
      <rect x="2" y="2" width="60" height="60" rx={shape === 0 ? 14 : shape === 1 ? 30 : 6}
        fill={`hsl(${hue} 80% 45%)`} stroke="#0d1b2e" strokeWidth="3" />
      {shape === 1 && <circle cx="32" cy="32" r="22" fill="none" stroke="#faf5ec" strokeWidth="2.5" strokeDasharray="4 4" />}
      <text x="32" y="40" textAnchor="middle" fontSize="22" fontWeight="700"
        fontFamily="Space Grotesk, sans-serif" fill="#faf5ec">{initials}</text>
    </svg>
  )
}

function ConfidenceMeter({ value }) {
  const color = value >= 75 ? 'bg-emerald-500' : value >= 45 ? 'bg-gold' : 'bg-ember'
  return (
    <div>
      <div className="flex justify-between items-baseline mb-1.5">
        <span className="font-mono text-[11px] tracking-widest text-ink/50">INVESTOR CONFIDENCE</span>
        <span className="font-bold text-xl">{value}<span className="text-sm text-ink/50">%</span></span>
      </div>
      <div className="h-3 rounded-full bg-ink/10 border border-ink/20 overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all duration-1000 ease-out`} style={{ width: `${value}%` }} />
      </div>
      <p className="font-mono text-[10px] text-ink/40 mt-1">confidence interval: meaningless</p>
    </div>
  )
}

function RevenueChart({ data }) {
  const W = 560, H = 160, P = 8
  const max = Math.max(...data)
  const pts = data.map((v, i) => {
    const x = P + (i / (data.length - 1)) * (W - 2 * P)
    const y = H - P - (v / max) * (H - 2 * P - 14)
    return [x, y]
  })
  const line = pts.map(p => p.join(',')).join(' ')
  const area = `${P},${H - P} ${line} ${W - P},${H - P}`
  const [lx, ly] = pts[pts.length - 1]
  const mid = pts[Math.floor(pts.length / 2)]

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Projected revenue chart (fictional)">
      {[0.25, 0.5, 0.75].map(f => (
        <line key={f} x1={P} x2={W - P} y1={H * f} y2={H * f} stroke="#0d1b2e" strokeOpacity="0.08" strokeDasharray="3 5" />
      ))}
      <polygon points={area} fill="#ff4d00" fillOpacity="0.12" />
      <polyline points={line} fill="none" stroke="#0d1b2e" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={mid[0]} cy={mid[1]} r="5" fill="#ffc53d" stroke="#0d1b2e" strokeWidth="2" />
      <circle cx={lx} cy={ly} r="6" fill="#ff4d00" stroke="#0d1b2e" strokeWidth="2" />
      <text x={lx - 4} y={ly - 12} textAnchor="end" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#0d1b2e">$∞ ARR</text>
      <text x={P} y={H - 2} fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#0d1b2e" fillOpacity="0.45">Q1</text>
      <text x={W / 2 - 8} y={H - 2} fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#0d1b2e" fillOpacity="0.45">Q{Math.floor(data.length / 2) + 1}</text>
      <text x={W - P} y={H - 2} textAnchor="end" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#0d1b2e" fillOpacity="0.45">IPO (maybe)</text>
    </svg>
  )
}

function Card({ icon: Icon, label, children, className = '' }) {
  return (
    <div className={`bg-white border-2 border-ink rounded-2xl p-5 shadow-[4px_4px_0_0_#0d1b2e] ${className}`}>
      <div className="flex items-center gap-2 mb-3">
        <span className="w-7 h-7 rounded-lg bg-ember/10 border border-ember/30 grid place-items-center">
          <Icon className="w-4 h-4 text-ember" />
        </span>
        <h3 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-ink/60">{label}</h3>
      </div>
      {children}
    </div>
  )
}

export default function ResultsDashboard({ startup: s }) {
  const VerdictIcon = VERDICT_ICON[s.verdictTone] || AlertTriangle

  return (
    <div className="pop-in">
      {/* header card */}
      <div className="bg-navy text-cream rounded-3xl border-2 border-ink shadow-[8px_8px_0_0_#ff4d00] overflow-hidden">
        <div className="dot-grid-light opacity-30 absolute" />
        <div className="relative p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="flex items-center gap-4">
              <StartupLogo name={s.name} size={72} />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{s.name}</h2>
                  <span className="font-mono text-[10px] bg-ember text-cream px-2 py-1 rounded-full font-semibold">{s.domain}</span>
                </div>
                <p className="text-cream/60 mt-1 font-serifit italic text-lg">"{s.tagline}"</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {[s.industry, s.model, s.randomness].map(t => (
                    <span key={t} className="font-mono text-[10px] px-2.5 py-1 rounded-full border border-cream/25 text-cream/70">{t}</span>
                  ))}
                  <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-gold/20 text-gold border border-gold/40">100% FICTIONAL</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-mono text-[10px] tracking-widest text-cream/50">POST-MONEY VALUATION</div>
              <div className="text-5xl sm:text-6xl font-bold text-gold tracking-tight leading-none">{s.valuation}</div>
              <div className="font-mono text-[10px] text-cream/40 mt-1">as of never · audited by vibes</div>
            </div>
          </div>
          <div className="mt-6 max-w-md">
            <ConfidenceMeter value={s.confidence} />
          </div>
        </div>
      </div>

      {/* verdict banner */}
      <div className={`mt-4 flex items-center gap-3 rounded-2xl border-2 px-5 py-4 ${
        s.verdictTone === 'good' ? 'bg-emerald-50 border-emerald-600/40'
        : s.verdictTone === 'mid' ? 'bg-gold/20 border-gold/60'
        : 'bg-red-50 border-red-500/40'
      }`}>
        <VerdictIcon className={`w-6 h-6 shrink-0 ${s.verdictTone === 'good' ? 'text-emerald-600' : s.verdictTone === 'mid' ? 'text-amber-600' : 'text-red-500'}`} />
        <div>
          <div className="font-mono text-[10px] tracking-widest text-ink/50">PARTNER VERDICT</div>
          <div className="font-bold">{s.verdict}</div>
        </div>
      </div>

      {/* body grid */}
      <div className="mt-4 grid md:grid-cols-2 gap-4">
        <Card icon={Target} label="THE PROBLEM NOBODY HAS">
          <p className="text-sm leading-relaxed text-ink/80">{s.problem}</p>
        </Card>
        <Card icon={Wrench} label="THE SOLUTION NOBODY REQUESTED">
          <p className="text-sm leading-relaxed text-ink/80">{s.solution}</p>
        </Card>
        <Card icon={Users} label="TARGET AUDIENCE">
          <p className="text-sm leading-relaxed text-ink/80">{s.audience}.</p>
          <p className="mt-3 font-mono text-[10px] text-ink/40">beachhead: whoever has a credit card</p>
        </Card>
        <Card icon={Bot} label="AI-POWERED FEATURES">
          <ul className="space-y-2">
            {s.aiFeatures.map((f, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-ink/80">
                <Sparkles className="w-3.5 h-3.5 text-ember mt-0.5 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* revenue + tam row */}
      <div className="mt-4 grid md:grid-cols-2 gap-4">
        <Card icon={ChartLine} label="PROJECTED REVENUE (TOTALLY MADE UP)">
          <RevenueChart data={s.chart} />
        </Card>
        <div className="flex flex-col gap-4">
          <Card icon={Banknote} label="MONETIZATION STRATEGY">
            <p className="text-sm leading-relaxed text-ink/80">{s.monetization}.</p>
          </Card>
          <Card icon={ShieldCheck} label="TOTAL ADDRESSABLE MARKET">
            <div className="text-3xl font-bold text-ember">{s.tam.value}</div>
            <p className="text-xs text-ink/50 mt-1 leading-relaxed">{s.tam.basis}</p>
          </Card>
        </div>
      </div>

      {/* founder pitch */}
      <Card icon={Quote} label={`YC-STYLE FOUNDER PITCH — ${s.founderName.toUpperCase()}`} className="mt-4">
        <p className="text-sm sm:text-base leading-relaxed text-ink/85 italic font-serifit">"{s.founderPitch}"</p>
      </Card>

      <p className="mt-4 text-center font-mono text-[10px] text-ink/40">
        generated by UNICORN FACTORY · all numbers fictional · all companies imaginary · all confidence unearned
      </p>
    </div>
  )
}
