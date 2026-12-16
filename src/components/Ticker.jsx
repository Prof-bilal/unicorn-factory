import { TrendingUp, TrendingDown } from 'lucide-react'
import { TICKER_ENTRIES } from '../data/content'

export default function Ticker() {
  const items = [...TICKER_ENTRIES, ...TICKER_ENTRIES]
  return (
    <div className="bg-navy text-cream overflow-hidden border-y-4 border-ember">
      <div className="flex items-center">
        <div className="shrink-0 bg-ember text-cream font-mono text-xs font-semibold px-4 py-2 flex items-center gap-2 z-10">
          <span className="w-2 h-2 rounded-full bg-cream pulse-dot" /> LIVE FEED
        </div>
        <div className="overflow-hidden flex-1 marquee-paused">
          <div className="flex whitespace-nowrap animate-marquee w-max">
            {items.map(([name, val, dir], i) => (
              <span key={i} className="inline-flex items-center gap-2 px-6 py-2 font-mono text-sm">
                <span className="text-cream/60">{name}</span>
                <span className="font-semibold">{val}</span>
                {dir === 'up'
                  ? <TrendingUp className="w-4 h-4 text-emerald-400" />
                  : <TrendingDown className="w-4 h-4 text-ember-2" />}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="text-center font-mono text-[10px] text-cream/40 pb-1.5 -mt-1">
        * all valuations simulated. all companies fictional. all hype real.
      </p>
    </div>
  )
}
