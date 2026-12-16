import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import IdeaWall from './components/IdeaWall'
import Generator from './components/Generator'
import Unicorns from './components/Unicorns'
import Footer from './components/Footer'
import { startupOfTheDay } from './lib/generate'

const STORAGE_KEY = 'unicorn-factory-saved-v1'

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export default function App() {
  const [startup, setStartup] = useState(null)
  const [unicorns, setUnicorns] = useState(loadSaved)
  const generatorRef = useRef(null)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(unicorns)) } catch { /* private mode */ }
  }, [unicorns])

  const savedIds = useMemo(() => new Set(unicorns.map(u => u.id)), [unicorns])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleGenerate = () => {
    generatorRef.current?.generate()
    scrollTo('generator')
  }

  const handleDaily = () => {
    setStartup(startupOfTheDay())
    scrollTo('generator')
  }

  const handleView = (s) => {
    setStartup(s)
    scrollTo('generator')
  }

  const handleToggleSave = useCallback((s) => {
    setUnicorns(prev =>
      prev.some(u => u.id === s.id) ? prev.filter(u => u.id !== s.id) : [s, ...prev]
    )
  }, [])

  const handleRemove = (id) => setUnicorns(prev => prev.filter(u => u.id !== id))
  const handleClearAll = () => setUnicorns([])
  const showUnicorns = () => scrollTo('unicorns')

  return (
    <div className="min-h-screen">
      <Nav savedCount={unicorns.length} onShowUnicorns={showUnicorns} />
      <main>
        <Hero onGenerate={handleGenerate} onDaily={handleDaily} onSeeIdeas={showUnicorns} />
        <Ticker />
        <IdeaWall />
        <Generator
          ref={generatorRef}
          startup={startup}
          setStartup={setStartup}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
        />
        <Unicorns
          unicorns={unicorns}
          onRemove={handleRemove}
          onView={handleView}
          onClearAll={handleClearAll}
        />
      </main>
      <Footer />
    </div>
  )
}
