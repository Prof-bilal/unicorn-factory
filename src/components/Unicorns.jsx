import { useState } from 'react'
import { BookmarkX, Eye, Sparkles, Trash2 } from 'lucide-react'
import { StartupLogo } from './ResultsDashboard'

export default function Unicorns({ unicorns, onRemove, onView, onClearAll }) {
  const [confirmClear, setConfirmClear] = useState(false)

  return (
    <section id="unicorns" className="py-20 bg-cream-2 border-t-2 border-ink/10 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-ember mb-3">// YOUR PORTFOLIO OF DOOM</p>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
              My <span className="font-serifit italic font-normal text-ember">Unicorns</span>
            </h2>
            <p className="mt-3 text-ink/60 max-w-lg">
              Every terrible idea you&apos;ve decided to believe in. Stored locally, judged forever.
            </p>
          </div>
          {unicorns.length > 0 && (
            confirmClear ? (
              <div className="flex items-center gap-2">
                <button onClick={() => { onClearAll(); setConfirmClear(false) }} className="bg-red-500 text-white font-bold px-4 py-2 rounded-full text-sm hover:bg-red-600">
                  Yes, delete my dreams
                </button>
                <button onClick={() => setConfirmClear(false)} className="font-bold px-4 py-2 rounded-full text-sm border-2 border-ink hover:bg-ink hover:text-cream">Keep them</button>
              </div>
            ) : (
              <button onClick={() => setConfirmClear(true)} className="inline-flex items-center gap-2 font-mono text-xs text-ink/50 hover:text-red-500 transition-colors">
                <Trash2 className="w-4 h-4" /> clear all ({unicorns.length})
              </button>
            )
          )}
        </div>

        {unicorns.length === 0 ? (
          <div className="border-2 border-dashed border-ink/25 rounded-3xl py-16 text-center">
            <BookmarkX className="w-10 h-10 text-ink/30 mx-auto mb-4" />
            <p className="text-ink/50 font-medium">No unicorns yet. Your portfolio is empty and so is your future.</p>
            <p className="font-mono text-xs text-ink/30 mt-1">generate something stupid, then save it before you come to your senses</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {unicorns.map(s => (
              <div key={s.id} className="bg-white border-2 border-ink rounded-2xl p-5 shadow-[4px_4px_0_0_#0d1b2e] hover:-translate-y-1 transition-transform group">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <StartupLogo name={s.name} size={44} />
                    <div className="min-w-0">
                      <h3 className="font-bold truncate">{s.name}</h3>
                      <p className="font-mono text-[10px] text-ink/40 truncate">{s.domain}</p>
                    </div>
                  </div>
                  <span className="font-bold text-ember whitespace-nowrap">{s.valuation}</span>
                </div>
                <p className="text-sm text-ink/60 mt-3 line-clamp-2 italic font-serifit">"{s.tagline}"</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-ink/40">
                    {new Date(s.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} · {s.industry}
                  </span>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity max-sm:opacity-100">
                    <button
                      onClick={() => onView(s)}
                      className="inline-flex items-center gap-1 text-xs font-bold bg-navy text-cream px-3 py-1.5 rounded-full hover:bg-ember transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" /> View
                    </button>
                    <button
                      onClick={() => onRemove(s.id)}
                      className="inline-flex items-center gap-1 text-xs font-bold border-2 border-ink px-3 py-1.5 rounded-full hover:bg-red-500 hover:border-red-500 hover:text-white transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {unicorns.length > 0 && (
          <p className="mt-8 text-center font-mono text-[10px] text-ink/40 flex items-center justify-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-ember" />
            saved in your browser's localStorage — we don't judge, the investors already did
          </p>
        )}
      </div>
    </section>
  )
}
