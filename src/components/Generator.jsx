import { useState, useRef, useImperativeHandle, forwardRef } from 'react'
import {
  Wand2, RefreshCw, Copy, Check, Share2, BookmarkPlus, BookmarkCheck,
  HandCoins, Loader2, Dices, Trash2,
} from 'lucide-react'
import { INDUSTRIES, BUSINESS_MODELS, RANDOMNESS_LEVELS } from '../data/content'
import { generateStartup, drawRaiseResult, pitchToText } from '../lib/generate'
import ResultsDashboard from './ResultsDashboard'

const RAISE_STEPS = [
  'Preparing pitch deck (10 slides, 9 are the same chart)',
  'Rehearsing "we\'re not really doing that" in the mirror',
  'Sending cold emails to 847 VCs (2 opened it)',
  'Waiting for replies (they\'re typing… probably)',
  'Negotiating valuation with a person named Brad',
  'Doing math we definitely understand',
]

const Generator = forwardRef(function Generator({ startup, setStartup, savedIds, onToggleSave }, ref) {
  const [randomness, setRandomness] = useState('questionable')
  const [industry, setIndustry] = useState('anything')
  const [model, setModel] = useState('whatever')
  const [customIdea, setCustomIdea] = useState('')
  const [copied, setCopied] = useState(false)
  const [raise, setRaise] = useState({ phase: 'idle', step: 0, result: null })
  const [generating, setGenerating] = useState(false)
  const resultRef = useRef(null)

  const runGenerate = (overrides = {}) => {
    setGenerating(true)
    // brief "thinking" delay for drama
    setTimeout(() => {
      setStartup(generateStartup({
        randomness: overrides.randomness ?? randomness,
        industry: overrides.industry ?? industry,
        model: overrides.model ?? model,
        customIdea: overrides.customIdea ?? customIdea,
      }))
      setGenerating(false)
      setCopied(false)
      setRaise({ phase: 'idle', step: 0, result: null })
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
    }, 450)
  }

  useImperativeHandle(ref, () => ({ generate: () => runGenerate() }))

  const doRaise = () => {
    if (raise.phase === 'pitching') return
    setRaise({ phase: 'pitching', step: 0, result: null })
    let i = 0
    const tick = setInterval(() => {
      i++
      if (i < RAISE_STEPS.length) {
        setRaise(r => ({ ...r, step: i }))
      } else {
        clearInterval(tick)
        setTimeout(() => {
          setRaise({ phase: 'done', step: RAISE_STEPS.length, result: drawRaiseResult() })
        }, 500)
      }
    }, 650)
  }

  const doCopy = async () => {
    if (!startup) return
    try {
      await navigator.clipboard.writeText(pitchToText(startup))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const doShare = async () => {
    if (!startup) return
    const text = pitchToText(startup)
    if (navigator.share) {
      try { await navigator.share({ title: `${startup.name} — UNICORN FACTORY`, text }) } catch { /* dismissed */ }
    } else {
      doCopy()
    }
  }

  const saved = startup && savedIds.has(startup.id)

  return (
    <section id="generator" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs tracking-[0.3em] text-ember mb-3">// THE MACHINE</p>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
            Mint Your<br />
            <span className="font-serifit italic font-normal text-ember">Unicorn.</span>
          </h2>
          <p className="mt-4 text-ink/60 max-w-xl">
            Pick your poison. Our proprietary algorithm (a deck of cards and denial) assembles a
            fully-funded pitch in 450 milliseconds.
          </p>
        </div>

        {/* config card */}
        <div className="bg-white border-2 border-ink rounded-3xl shadow-[8px_8px_0_0_#0d1b2e] p-6 sm:p-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* randomness */}
            <div>
              <label className="font-mono text-[11px] font-semibold tracking-[0.18em] text-ink/50">RANDOMNESS LEVEL</label>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {RANDOMNESS_LEVELS.map(l => (
                  <button
                    key={l.id}
                    onClick={() => setRandomness(l.id)}
                    className={`rounded-xl border-2 px-3 py-3 text-left transition-all ${
                      randomness === l.id
                        ? 'border-ember bg-ember text-cream shadow-[3px_3px_0_0_#0d1b2e] -translate-y-0.5'
                        : 'border-ink/20 bg-cream hover:border-ink'
                    }`}
                  >
                    <div className="font-bold text-sm leading-tight">{l.label}</div>
                    <div className={`text-[10px] mt-1 leading-snug ${randomness === l.id ? 'text-cream/80' : 'text-ink/50'}`}>{l.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* selects */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="font-mono text-[11px] font-semibold tracking-[0.18em] text-ink/50">INDUSTRY</label>
                <select
                  value={industry}
                  onChange={e => setIndustry(e.target.value)}
                  className="mt-3 w-full bg-cream border-2 border-ink rounded-xl px-3 py-3 font-semibold text-sm focus:outline-none focus:border-ember appearance-none cursor-pointer"
                >
                  {INDUSTRIES.map(i => <option key={i.id} value={i.id}>{i.label}</option>)}
                </select>
              </div>
              <div>
                <label className="font-mono text-[11px] font-semibold tracking-[0.18em] text-ink/50">BUSINESS MODEL</label>
                <select
                  value={model}
                  onChange={e => setModel(e.target.value)}
                  className="mt-3 w-full bg-cream border-2 border-ink rounded-xl px-3 py-3 font-semibold text-sm focus:outline-none focus:border-ember appearance-none cursor-pointer"
                >
                  {BUSINESS_MODELS.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}
                </select>
                <p className="text-[11px] text-ink/40 mt-1.5">{BUSINESS_MODELS.find(m => m.id === model)?.blurb}</p>
              </div>
            </div>
          </div>

          {/* custom idea */}
          <div className="mt-6">
            <label className="font-mono text-[11px] font-semibold tracking-[0.18em] text-ink/50">
              OPTIONAL CUSTOM IDEA <span className="text-ink/30">(we will ruin it beautifully)</span>
            </label>
            <input
              value={customIdea}
              onChange={e => setCustomIdea(e.target.value)}
              maxLength={80}
              placeholder="e.g. an app that delivers soup to houseplants"
              className="mt-3 w-full bg-cream border-2 border-ink rounded-xl px-4 py-3.5 font-medium placeholder:text-ink/30 focus:outline-none focus:border-ember"
            />
          </div>

          <button
            onClick={() => runGenerate()}
            disabled={generating}
            className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-ember text-cream font-bold px-10 py-4 rounded-full text-lg shadow-[5px_5px_0_0_#0d1b2e] hover:shadow-[2px_2px_0_0_#0d1b2e] hover:translate-x-[3px] hover:translate-y-[3px] disabled:opacity-70 transition-all"
          >
            {generating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
            {generating ? 'Consulting the algorithm…' : 'Generate Startup'}
          </button>
        </div>

        {/* results */}
        <div ref={resultRef} className="mt-12 scroll-mt-24">
          {!startup && !generating && (
            <div className="border-2 border-dashed border-ink/25 rounded-3xl py-20 text-center">
              <Dices className="w-10 h-10 text-ink/30 mx-auto mb-4" />
              <p className="text-ink/50 font-medium">Your unicorn awaits. It is almost certainly stupid.</p>
              <p className="font-mono text-xs text-ink/30 mt-1">hit generate. or don&apos;t. we&apos;re a startup, we&apos;ll pivot.</p>
            </div>
          )}
          {generating && (
            <div className="border-2 border-dashed border-ember/50 rounded-3xl py-20 text-center bg-ember/5">
              <Loader2 className="w-10 h-10 text-ember animate-spin mx-auto mb-4" />
              <p className="font-bold text-lg">Training a small model on pure vibes…</p>
              <p className="font-mono text-xs text-ink/40 mt-1">this usually takes 450ms. today it takes drama.</p>
            </div>
          )}
          {startup && !generating && (
            <>
              <ResultsDashboard startup={startup} />

              {/* action bar */}
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={() => runGenerate()}
                  className="inline-flex items-center gap-2 bg-navy text-cream font-bold px-5 py-3 rounded-full hover:bg-navy-2 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" /> Generate Another
                </button>
                <button
                  onClick={() => onToggleSave(startup)}
                  className={`inline-flex items-center gap-2 font-bold px-5 py-3 rounded-full border-2 transition-all ${
                    saved
                      ? 'bg-gold/30 border-gold text-ink'
                      : 'bg-white border-ink hover:bg-ink hover:text-cream'
                  }`}
                >
                  {saved ? <BookmarkCheck className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />}
                  {saved ? 'Saved to My Unicorns' : 'Save to My Unicorns'}
                </button>
                <button
                  onClick={doCopy}
                  className="inline-flex items-center gap-2 bg-white border-2 border-ink font-bold px-5 py-3 rounded-full hover:bg-ink hover:text-cream transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy Pitch'}
                </button>
                <button
                  onClick={doShare}
                  className="inline-flex items-center gap-2 bg-white border-2 border-ink font-bold px-5 py-3 rounded-full hover:bg-ink hover:text-cream transition-colors"
                >
                  <Share2 className="w-4 h-4" /> Share
                </button>
                <button
                  onClick={doRaise}
                  disabled={raise.phase === 'pitching'}
                  className="inline-flex items-center gap-2 bg-ember text-cream font-bold px-5 py-3 rounded-full shadow-[3px_3px_0_0_#0d1b2e] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_0_#0d1b2e] transition-all disabled:opacity-70"
                >
                  {raise.phase === 'pitching' ? <Loader2 className="w-4 h-4 animate-spin" /> : <HandCoins className="w-4 h-4" />}
                  Raise Funding
                </button>
              </div>

              {/* raise funding result */}
              {(raise.phase === 'pitching' || raise.phase === 'done') && (
                <div className="mt-4 bg-navy text-cream rounded-2xl border-2 border-ink p-5 pop-in">
                  <div className="font-mono text-[10px] tracking-widest text-gold mb-2">// FUNDRAISING SIMULATOR</div>
                  {raise.phase === 'pitching' ? (
                    <div className="space-y-2">
                      {RAISE_STEPS.slice(0, raise.step + 1).map((s, i) => (
                        <p key={i} className="text-sm flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-ember pulse-dot shrink-0" />
                          {s}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <div>
                      <p className="text-2xl font-bold text-gold">{raise.result.text}</p>
                      <p className={`mt-2 font-mono text-[11px] ${raise.result.tone === 'good' ? 'text-emerald-300' : raise.result.tone === 'mid' ? 'text-gold' : 'text-red-300'}`}>
                        {raise.result.tone === 'good' ? '▲ term sheet achieved (probably fake)'
                          : raise.result.tone === 'mid' ? '◆ interesting… but also concerning'
                          : '▼ rejected (the algorithm respects your persistence)'}
                      </p>
                      <button onClick={() => setRaise({ phase: 'idle', step: 0, result: null })} className="mt-3 text-xs font-mono text-cream/50 hover:text-cream underline underline-offset-2">
                        <Trash2 className="w-3 h-3 inline mr-1" />dismiss this reality
                      </button>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
})

export default Generator
