import { useEffect, useState } from 'react'
import { Bookmark } from 'lucide-react'

export default function Nav({ savedCount, onShowUnicorns }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-cream/90 backdrop-blur-md border-b border-ink/10' : ''}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded-lg bg-ember text-cream grid place-items-center font-bold text-sm group-hover:rotate-12 transition-transform">U</span>
          <span className="font-bold tracking-tight text-lg">UNICORN<span className="text-ember">//</span>FACTORY</span>
        </a>
        <nav className="flex items-center gap-1 sm:gap-2">
          <a href="#generator" className="hidden sm:inline-flex px-3 py-2 text-sm font-medium rounded-full hover:bg-ink/5 transition-colors">Generator</a>
          <a href="#ideas" className="hidden sm:inline-flex px-3 py-2 text-sm font-medium rounded-full hover:bg-ink/5 transition-colors">The Wall</a>
          <button
            onClick={onShowUnicorns}
            className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-full border border-ink/15 hover:border-ink hover:bg-ink hover:text-cream transition-all"
          >
            <Bookmark className="w-4 h-4" />
            My Unicorns
            {savedCount > 0 && (
              <span className="ml-0.5 min-w-5 h-5 px-1 rounded-full bg-ember text-cream text-[11px] font-bold grid place-items-center">{savedCount}</span>
            )}
          </button>
        </nav>
      </div>
    </header>
  )
}
