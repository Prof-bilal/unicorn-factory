import { ArrowRight, Dices, ShieldAlert, Gauge } from 'lucide-react'
import { IDEA_WALL } from '../data/content'

const STATS = [
  { icon: Dices, value: '14,203', label: 'imaginary unicorns created', note: '(we count duplicates)' },
  { icon: Gauge, value: '97.3%', label: 'investor confidence index', note: '±40% confidence interval' },
  { icon: ShieldAlert, value: '$0', label: 'real revenue generated', note: 'the business model is belief' },
]

function FloatingCard({ item, className, tilt }) {
  return (
    <div
      className={`float-y absolute ${className}`}
      style={{ '--tilt': `${tilt}deg` }}
    >
      <div className="bg-white border-2 border-ink rounded-xl px-4 py-3 shadow-[4px_4px_0_0_#0d1b2e] max-w-[220px]">
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold text-sm truncate">{item.name}</span>
          <span className="font-mono text-[10px] font-semibold text-ember shrink-0">{item.val}</span>
        </div>
        <p className="text-xs text-ink/60 mt-1 leading-snug">{item.pitch}</p>
      </div>
    </div>
  )
}

export default function Hero({ onGenerate, onDaily, onSeeIdeas }) {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      {/* backdrop decorations */}
      <div className="absolute inset-0 dot-grid opacity-60 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-ember/15 blur-3xl pointer-events-none" />
      <div className="absolute top-64 -left-32 w-[380px] h-[380px] rounded-full bg-navy/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-10">
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-12 items-center">
          <div>
            <div className="rise-in inline-flex items-center gap-2 bg-navy text-cream font-mono text-xs px-3 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-ember pulse-dot" />
              SEED ROUND: $0.00 RAISED · VALUATION: PRICELSS
            </div>

            <h1 className="rise-in text-[13vw] sm:text-7xl lg:text-[86px] font-bold leading-[0.95] tracking-tight" style={{ animationDelay: '80ms' }}>
              Your Next<br />
              <span className="font-serifit italic font-normal text-ember">Unicorn</span> Is<br />
              Probably <span className="relative inline-block">Stupid
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" preserveAspectRatio="none"><path d="M2 9 Q 50 2 100 8 T 198 6" stroke="#ff4d00" strokeWidth="5" fill="none" strokeLinecap="round"/></svg>
              </span>
            </h1>

            <p className="rise-in mt-6 text-lg sm:text-xl text-ink/70 max-w-xl leading-relaxed" style={{ animationDelay: '160ms' }}>
              Turn questionable thoughts into venture-backed billion-dollar startups.
              Powered by absolutely unnecessary artificial intelligence.
            </p>

            <div className="rise-in mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: '240ms' }}>
              <button
                onClick={onGenerate}
                className="group inline-flex items-center gap-2 bg-ember text-cream font-bold px-7 py-4 rounded-full text-lg shadow-[5px_5px_0_0_#0d1b2e] hover:shadow-[2px_2px_0_0_#0d1b2e] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                Generate My Startup
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onDaily}
                className="inline-flex items-center gap-2 bg-white border-2 border-ink font-bold px-6 py-4 rounded-full text-lg shadow-[5px_5px_0_0_#0d1b2e] hover:shadow-[2px_2px_0_0_#0d1b2e] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
              >
                Startup of the Day
              </button>
              <button onClick={onSeeIdeas} className="px-4 py-4 font-semibold text-ink/60 hover:text-ink underline underline-offset-4 decoration-ember decoration-2 transition-colors">
                See Previous Unicorns →
              </button>
            </div>

            {/* stats */}
            <div className="rise-in mt-12 grid grid-cols-3 gap-3 max-w-xl" style={{ animationDelay: '320ms' }}>
              {STATS.map(({ icon: Icon, value, label, note }) => (
                <div key={label} className="bg-white border border-ink/15 rounded-xl p-3.5">
                  <Icon className="w-4 h-4 text-ember mb-2" />
                  <div className="text-2xl font-bold tracking-tight">{value}</div>
                  <div className="text-[11px] font-medium text-ink/70 leading-tight">{label}</div>
                  <div className="text-[10px] text-ink/40 font-mono mt-1">{note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* floating idea collage */}
          <div className="relative h-[420px] hidden lg:block" aria-hidden>
            <FloatingCard item={IDEA_WALL[0]} className="top-6 right-8" tilt={3} />
            <FloatingCard item={IDEA_WALL[2]} className="top-40 left-4" tilt={-4} />
            <FloatingCard item={IDEA_WALL[4]} className="top-72 right-16" tilt={2} />
            <FloatingCard item={IDEA_WALL[8]} className="bottom-6 left-16" tilt={-2} />
            {/* center badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 float-y" style={{ '--tilt': '0deg' }}>
              <div className="w-28 h-28 rounded-full bg-navy text-cream grid place-items-center text-center border-4 border-cream shadow-[6px_6px_0_0_#ff4d00]">
                <div>
                  <div className="text-2xl font-bold leading-none">98%</div>
                  <div className="text-[9px] font-mono mt-1 leading-tight">HYPE<br/>INDEX</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
