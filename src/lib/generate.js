import {
  INDUSTRIES, BUSINESS_MODELS, RANDOMNESS_LEVELS,
  NAME_PREFIXES, NAME_CORES, NAME_SUFFIXES,
  PITCHES, VERBS, ACTIVITIES, PROBLEMS, SOLUTIONS, AUDIENCES,
  AI_FEATURES, MONETIZATIONS, TAGLINES, VERDICTS,
  FOUNDER_BACKGROUNDS, FOUNDER_PITCHES, RAISE_GOALS, MOATS,
  RAISE_RESULTS, pick, pickN, randInt, randFloat, fill, formatMoney,
} from '../data/content'

const getIndustry = (id) => INDUSTRIES.find(i => i.id === id) || pick(INDUSTRIES)
const getModel = (id) => BUSINESS_MODELS.find(m => m.id === id) || pick(BUSINESS_MODELS)
const getLevel = (id) => RANDOMNESS_LEVELS.find(l => l.id === id) || pick(RANDOMNESS_LEVELS)

function makeName(customIdea) {
  if (Math.random() < 0.06) {
    const weird = pick(['Goblin', 'Snack', 'Soggy', 'Yeet', 'Trillion', 'Dad', 'Moist', 'Feral'])
    return `${weird} ${pick(['Cart', 'Works', 'Labs', 'HQ', 'Stack', 'Pay', 'Chain'])}`
  }
  const prefix = pick(NAME_PREFIXES)
  const core = pick(NAME_CORES)
  const suffix = pick(NAME_SUFFIXES)
  let name = `${prefix}${core}${suffix}`
  if (customIdea && Math.random() < 0.5) {
    const words = customIdea.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/).filter(Boolean)
    if (words.length) {
      const w = words[randInt(0, words.length - 1)]
      const cap = w[0].toUpperCase() + w.slice(1)
      name = Math.random() < 0.5 ? `${prefix}${cap}${suffix}` : `${cap}${core}${suffix}`
    }
  }
  return name.replace(/([a-z])([A-Z])/g, '$1$2')
}

function makeTam(industry) {
  const factor = randFloat(0.02, 0.35) * (1 + randInt(0, 3) * 0.35)
  const value = industry.tamBase * factor
  return {
    value: value >= 1 ? `$${value.toFixed(1)}${industry.tamUnit}` : `$${Math.round(value * 1000)}B`,
    basis: `(${randInt(2, 9)}.${randInt(0, 9)}% of the global ${industry.label.toLowerCase()} spend, per our internal model, which is vibes)`,
  }
}

function makeValuation(level) {
  const [lo, hi] = level.range
  const raw = randFloat(lo, hi)
  return raw >= 1000 ? `$${(raw / 1000).toFixed(1)}B` : `$${Math.round(raw)}M`
}

function makeChart() {
  const pts = []
  let v = randFloat(0.02, 0.4)
  for (let i = 0; i < 8; i++) {
    pts.push(v)
    v *= randFloat(1.8, 4.2)
  }
  return pts
}

export function generateStartup({ randomness = 'questionable', industry = 'anything', model = 'whatever', customIdea = '' } = {}) {
  const level = getLevel(randomness)
  const ind = getIndustry(industry)
  const mod = getModel(model)
  const name = makeName(customIdea.trim())
  const industryLower = ind.label.toLowerCase()
  const modelLower = mod.label.toLowerCase()
  const year = pick([2024, 2025, 2026])
  const activity = pick(ACTIVITIES)
  const audience = pick(AUDIENCES).replace('{industryLower}', industryLower)
  const verb = pick(VERBS)

  const vars = {
    name, industryLower, modelLower, model: mod.label, activity, audience,
    verb, year,
    insaneSuffix: level.id === 'insane' ? ' (results may include sentience)' : '',
  }

  const tam = makeTam(ind)
  const valuation = makeValuation(level)
  const confidence = Math.min(99, Math.max(12, Math.round(
    level.id === 'safe' ? randInt(62, 96)
    : level.id === 'questionable' ? randInt(38, 88)
    : randInt(15, 97),
  )))
  const verdict = VERDICTS.find(v => confidence >= v.min)

  const founderName = pick(['Derek', 'Priya', 'Marcus', 'Jules', 'Tanya', 'Kenji', 'Brianna', 'Omar', 'Sasha', 'Felix'])
  const raise = formatMoney(randFloat(1.5, 45))
  const valuationPre = formatMoney(randFloat(8, 400))
  const goal = pick(RAISE_GOALS)
  const moat = pick(MOATS)
  const background = pick(FOUNDER_BACKGROUNDS)

  const founderPitch = fill(pick(FOUNDER_PITCHES), {
    ...vars, founder: founderName, raise, valuationPre, valuation,
    tam: `${tam.value} ${tam.basis}`, goal, moat, background,
  })

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    domain: `${name.toLowerCase().replace(/[^a-z0-9]/g, '')}.ai`,
    industry: ind.label,
    industryId: ind.id,
    model: mod.label,
    modelId: mod.id,
    randomness: level.label,
    pitch: fill(pick(PITCHES), vars),
    problem: fill(pick(PROBLEMS), vars),
    solution: fill(pick(SOLUTIONS), vars),
    audience,
    aiFeatures: pickN(AI_FEATURES, randInt(3, 4)).map(f => fill(f, vars)),
    monetization: fill(pick(MONETIZATIONS), vars),
    tam,
    valuation,
    confidence,
    verdict: verdict.text,
    verdictTone: verdict.tone,
    founderName,
    founderPitch,
    tagline: fill(pick(TAGLINES), vars),
    chart: makeChart(),
    customIdea: customIdea.trim(),
    createdAt: new Date().toISOString(),
  }
}

export function startupOfTheDay() {
  // Deterministic-ish: seed from date string
  const today = new Date().toISOString().slice(0, 10)
  let seed = [...today].reduce((a, c) => a + c.charCodeAt(0), 0)
  const origRandom = Math.random
  Math.random = () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
  try {
    return generateStartup({
      randomness: RANDOMNESS_LEVELS[seed % 3].id,
      industry: INDUSTRIES[seed % INDUSTRIES.length].id,
      model: BUSINESS_MODELS[seed % BUSINESS_MODELS.length].id,
    })
  } finally {
    Math.random = origRandom
  }
}

export function drawRaiseResult() {
  return pick(RAISE_RESULTS)
}

export function pitchToText(s) {
  return [
    `${s.name} — ${s.tagline}`,
    `${s.pitch}`,
    ``,
    `PROBLEM: ${s.problem}`,
    `SOLUTION: ${s.solution}`,
    `AUDIENCE: ${s.audience}`,
    `AI FEATURES:`,
    ...s.aiFeatures.map(f => `  • ${f}`),
    `MONETIZATION: ${s.monetization}`,
    `TAM: ${s.tam.value} ${s.tam.basis}`,
    `VALUATION: ${s.valuation} (completely made up)`,
    `INVESTOR CONFIDENCE: ${s.confidence}%`,
    `VERDICT: ${s.verdict}`,
    ``,
    `— generated by UNICORN FACTORY. all numbers fictional. all hype real.`,
  ].join('\n')
}
