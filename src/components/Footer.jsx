import { Rocket } from 'lucide-react'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-navy text-cream border-t-4 border-ember">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr] gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-lg bg-ember text-cream grid place-items-center font-bold text-sm">U</span>
              <span className="font-bold tracking-tight text-lg">UNICORN<span className="text-ember">//</span>FACTORY</span>
            </div>
            <p className="text-cream/60 text-sm leading-relaxed max-w-sm">
              The world's first startup generator powered by absolutely unnecessary AI.
              Every terrible idea is a billion-dollar opportunity. You just need better marketing.
            </p>
            <p className="mt-4 font-mono text-[10px] text-cream/30">
              NOT financial advice. NOT real startups. NOT a real company. Probably.
            </p>
          </div>
          <div>
            <h4 className="font-mono text-xs tracking-widest text-ember mb-4">PRODUCT</h4>
            <ul className="space-y-2 text-sm text-cream/70">
              <li><a href="#generator" className="hover:text-cream">The Generator</a></li>
              <li><a href="#ideas" className="hover:text-cream">The Wall of Unicorns</a></li>
              <li><a href="#unicorns" className="hover:text-cream">My Unicorns</a></li>
              <li><span className="text-cream/30">Enterprise (coming never)</span></li>
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-xs tracking-widest text-ember mb-4">LEGAL</h4>
            <ul className="space-y-2 text-sm text-cream/70">
              <li><span className="text-cream/30">Terms (we can change them)</span></li>
              <li><span className="text-cream/30">Privacy (we store your hopes)</span></li>
              <li><span className="text-cream/30">Disclaimers (everything is fake)</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-cream/15 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] text-cream/40">
          <span>© {CURRENT_YEAR} UNICORN FACTORY — a satire. day 02 of 30 days of AI slop.</span>
          <span className="inline-flex items-center gap-1.5"><Rocket className="w-3.5 h-3.5 text-ember" /> made with real effort, fake revenue</span>
        </div>
      </div>
    </footer>
  )
}
