import { IDEA_WALL } from '../data/content'

function WallCard({ item }) {
  return (
    <div className="shrink-0 w-[280px] sm:w-[320px] mx-3 bg-white border-2 border-ink rounded-2xl p-4 shadow-[5px_5px_0_0_#0d1b2e] hover:-translate-y-1 hover:rotate-0 transition-all duration-300 rotate-[-0.5deg]">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-bold text-base leading-tight">{item.name}</h3>
        <span className="font-mono text-xs font-semibold text-ember bg-ember/10 px-2 py-0.5 rounded-full shrink-0">{item.val}</span>
      </div>
      <p className="text-sm text-ink/60 mt-2 leading-snug min-h-[40px]">{item.pitch}</p>
      <div className="mt-3 flex items-center gap-2 font-mono text-[10px] text-ink/40">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-dot" />
        <span>SERIES A+ · {item.val} valuation</span>
      </div>
    </div>
  )
}

export default function IdeaWall() {
  const doubled = [...IDEA_WALL, ...IDEA_WALL]
  return (
    <section id="ideas" className="py-20 bg-navy text-cream relative overflow-hidden">
      <div className="absolute inset-0 dot-grid-light opacity-40 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 mb-10">
        <p className="font-mono text-xs tracking-[0.3em] text-ember-2 mb-3">// THE WALL OF PREVIOUS UNICORNS</p>
        <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
          Already funded.<br />
          <span className="font-serifit italic font-normal text-gold">Already stupid.</span>
        </h2>
        <p className="mt-4 text-cream/60 max-w-lg">
          A scrolling monument to ideas that raised real money. Hover to pause and contemplate your choices.
        </p>
      </div>
      <div className="relative marquee-paused overflow-hidden">
        <div className="flex w-max animate-marquee py-4">
          {doubled.map((item, i) => (
            <div key={i} className="mx-3 rotate-0">
              <WallCard item={item} />
            </div>
          ))}
        </div>
      </div>
      <div className="relative text-center mt-8 font-mono text-xs text-cream/40">
        scroll speed: hype-dependent · pause on hover · no take-backs
      </div>
    </section>
  )
}
