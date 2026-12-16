// ─────────────────────────────────────────────────────────────
// UNICORN FACTORY — curated nonsense content
// Everything here is fictional satire. No real companies,
// no real numbers, no real investors (probably).
// ─────────────────────────────────────────────────────────────

export const INDUSTRIES = [
  { id: 'technology', label: 'Technology', tamBase: 4.2, tamUnit: 'T' },
  { id: 'food', label: 'Food', tamBase: 1.8, tamUnit: 'T' },
  { id: 'healthcare', label: 'Healthcare', tamBase: 9.1, tamUnit: 'T' },
  { id: 'productivity', label: 'Productivity', tamBase: 1.1, tamUnit: 'T' },
  { id: 'finance', label: 'Finance', tamBase: 27, tamUnit: 'T' },
  { id: 'anything', label: 'Anything', tamBase: 31.4, tamUnit: 'T' },
]

export const BUSINESS_MODELS = [
  { id: 'saas', label: 'SaaS', blurb: 'Charge per seat for software nobody opens' },
  { id: 'marketplace', label: 'Marketplace', blurb: 'Take a cut of transactions that may not occur' },
  { id: 'subscription', label: 'Subscription', blurb: 'Bill monthly for the privilege of existing' },
  { id: 'ai-agent', label: 'AI Agent', blurb: 'An agent that agents on your behalf' },
  { id: 'whatever', label: 'Whatever', blurb: 'The model is vibes-based' },
]

export const RANDOMNESS_LEVELS = [
  { id: 'safe', label: 'Safe', desc: 'Mildly stupid. Series A plausible.', range: [40, 900], unit: 'M' },
  { id: 'questionable', label: 'Questionable', desc: 'Investors will ask questions. You will lie.', range: [120, 4200], unit: 'M' },
  { id: 'insane', label: 'Completely Insane', desc: 'A Sequoia partner will DM you anyway.', range: [800, 12000], unit: 'M' },
]

// ── Names ────────────────────────────────────────────────────

export const NAME_PREFIXES = [
  'Nimbus', 'Vantage', 'Quantum', 'Loom', 'Parable', 'Cinder', 'Halcyon',
  'Pivot', 'Ozone', 'Saffron', 'Hexlab', 'Wayward', 'Kilter', 'Fathom',
  'Meridian', 'Tessel', 'Bluestone', 'Copperline', 'Driftwell', 'Axiomatic',
]
export const NAME_CORES = [
  'Cart', 'Desk', 'Mind', 'Loop', 'Grid', 'Forge', 'Nest', 'Path', 'Layer',
  'Signal', 'Frame', 'Vault', 'Pilot', 'Orbit', 'Kernel', 'Bloom', 'Ledger',
  'Circuit', 'Harbor', 'Prism', 'Torque', 'Canvas', 'Drift', 'Spire', 'Flux',
]
export const NAME_SUFFIXES = [
  '', '', '', 'AI', 'OS', 'HQ', 'Labs', 'ly', 'base', 'Works', 'Stack', 'Mind',
  'Cloud', 'Loop', 'io', 'Co', 'Systems', 'Dynamics',
]

export const INSANE_NAME_WEIRD = [
  'Chief', 'Goblin', 'Snack', 'Dad', 'Goblin', 'Yeet', 'Goblin', 'Soggy',
  'Goblin', 'Trillion', 'Goblin', 'Goblin', 'Goblin', 'Goblin',
]

// ── Pitch fields ─────────────────────────────────────────────

export const PITCHES = [
  'The {model} that turns {industryLower} into a recurring revenue line item.',
  '{name} is {industryLower}, but it pays you. Allegedly.',
  'We {verb} for {audience}, except now it is a platform.',
  'The first {model} built exclusively for people who {activity} professionally.',
  'Stop {activity}. Start {paying}.',
  'An AI-powered {model} for the {industryLower} industry\'s most underserved niche: everyone.',
  'We took {activity}, added "AI", and raised a seed round. You\'re welcome.',
  'The {model} that makes {activity} feel like a growth hack.',
]

export const VERBS = [
  'automate', 'disrupt', 'synergize', 'operationalize', 'monetize',
  'orchestrate', 'productize', 'tokenize', 'gamify', 'verticalize',
]
export const ACTIVITIES = [
  'replying to emails', 'attending meetings about meetings', 'updating spreadsheets nobody reads',
  'expensing lunch', 'scheduling calls across time zones', 'writing status updates',
  'onboarding new hires', 'renaming files', 'managing OKRs', 'circling back',
  'aligning stakeholders', 'moving cards on a board', 'summarizing threads',
  'chasing invoices', 'proofreading apologies', 'retrofitting processes',
]

export const PROBLEMS = [
  'Every {industryLower} team still does {activity} manually. In {year}. On purpose. This is the inefficiency we were born to monetize.',
  'There is currently no way to {activity} with {model}-grade leverage. Customers have resorted to, and this is documented, vibes.',
  'A 2024 internal study (funded by us, cited by no one) found that {audience} waste 4.7 hours per week on {activity}. We did the math. It was devastating.',
  'The {industryLower} industry loses an estimated $900B annually to {activity}. We refuse to let another dollar escape.',
  'Existing tools treat {activity} like a solved problem. They are wrong. They are also our competitors, so we say this respectfully.',
  'Nobody has ever {activity} in a way that generates a defensible moat. Until now. The moat is real. It is also on fire.',
]

export const SOLUTIONS = [
  '{name} is a {model} that uses AI to {verb} {activity} — end to end, hands-free, while you refresh Twitter.',
  'Our proprietary {modelLower} ingests your workflows and returns {activity} as a service. Magic. Mostly.{insaneSuffix}',
  '{name} replaces {activity} with a delightful dashboard and a Slack bot that judges you gently.',
  'We built an agentic layer on top of your existing stack that {verb}s {activity} 10,000x faster. The 10,000x is marketing. The speed is real-ish.',
  'One click turns {activity} into a subscription. That click is free. The subscription is not.',
  'Our AI copilot watches you {activity}, learns your shame, and quietly fixes it overnight.',
]

export const AUDIENCES = [
  'mid-market companies with too many Slack channels',
  'founders who pivot until they pivot',
  'ops teams surviving on copy-paste',
  'anyone with a credit card and a growth mandate',
  'enterprise buyers who say "digital transformation" out loud',
  'freelancers billing by the existential crisis',
  'VCs looking for their next portfolio company to believe in',
  'the {industryLower} industry (all of it)',
  'people who attended a webinar once',
  'compliance departments with nothing to do',
]

export const AI_FEATURES = [
  'Predictive {activity} (predictions are vibes, legally)',
  'Generative dashboards that write their own OKRs',
  'A copilot that hallucinates your KPIs confidently',
  'Sentiment analysis for {activity}',
  'Autonomous agents that attend meetings so you don\'t have to',
  'Real-time synergy scoring',
  'An LLM trained on your competitors\' pitch decks',
  'Smart nudges delivered at 2am for maximum anxiety',
  'An "AI" button that just shuffles your numbers around',
  'Natural language {activity}',
  'A recommendation engine for things you don\'t need',
  'Prompt-based everything (our prompts are better)',
  'Vector embeddings of pure optimism',
  'A moat-as-a-service API',
  'Multi-agent orchestration (the agents are also confused)',
  'Fine-tuned on vibes, tuned again on more vibes',
]

export const MONETIZATIONS = [
  'Per-seat SaaS pricing at $49/seat/month (annual discount: you commit to pain)',
  'A marketplace take rate of 18% on transactions that may not occur',
  'Tiered subscriptions: Free (lies), Pro (lies faster), Enterprise (lies with SSO)',
  'Usage-based pricing billed per "AI inference" — the inference is a shrug',
  'We take a cut of the value we create, which is vibes',
  'Freemium model where "premium" unlocks the actual product',
  'Outcome-based pricing: you only pay when {activity} improves (it won\'t)',
  'A $999/month "founder OS" tier with a Discord community',
]

export const TAGLINES = [
  'Charge more. Do less. Ship vibes.',
  'The future of {industryLower} is a dashboard.',
  'Built different. Billed monthly.',
  'Your {activity}, automated into oblivion.',
  'We don\'t solve problems. We reframe them as features.',
  'AI-powered. Pitch-deck-approved.',
  'Less work. More leverage. Same nap.',
  'Disruption, but make it recurring revenue.',
  'From zero to term sheet in one slide.',
  '{activity}, but make it SaaS.',
  'Sleep is a feature. Revenue is the product.',
  'The {modelLower} you didn\'t know you needed to pay for.',
]

export const VERDICTS = [
  { min: 90, text: 'TERM SHEET (pending legal review of reality)', tone: 'good' },
  { min: 75, text: 'PROCEED TO DILIGENCE — diligence defined as vibes', tone: 'good' },
  { min: 60, text: 'CONDITIONAL INTEREST — pivot required: add "AI" to the name', tone: 'mid' },
  { min: 40, text: 'PASS — but keep the deck, it\'s funnier than most', tone: 'mid' },
  { min: 0, text: 'IMMEDIATE PASS — the board found your idea in a group chat first', tone: 'bad' },
]

export const FOUNDER_BACKGROUNDS = [
  'a Stanford dropout who interned at a startup that pivoted twice',
  'ex-Palantir, ex-regret, ex-sleep schedule',
  'a former consultant who "did strategy" for 18 months',
  'a YC W22 founder whose last startup was also this',
  'a growth marketer who can say "delight" in four languages',
  'an ex-banker who discovered spreadsheets can lie beautifully',
]

export const FOUNDER_PITCHES = [
  'I\'m {founder}. I noticed that {industryLower} teams still {activity}, which is insane in {year}. {name} is the {modelLower} that fixes it. We\'re raising ${raise} to {goal}. If this works, it\'s a {valuation} company. If it doesn\'t, it\'s a very expensive lesson we\'ll write a blog post about.',
  'Quick context: I\'ve {background}. The insight that changed everything: {activity} is broken, and nobody was brave enough to charge for fixing it. {name} does exactly that. We\'re asking for ${raise} on a ${valuationPre} pre. The market is {tam}. The moat is {moat}. The nap schedule is aggressive.',
]

export const RAISE_GOALS = [
  'hire a team of 14 engineers who never sleep (we checked)',
  'book a Super Bowl ad before the product exists',
  'achieve "category creation" in a market we invented',
  'hire a chief vibe officer (title is real, salary is not)',
  'rent a WeWork with a slide (the slide matters)',
]

export const MOATS = [
  'data nobody else has because nobody else cares',
  'a Slack community of 12 very loud people',
  'proprietary prompts (they\'re just good questions)',
  'first-mover advantage in a market we made up',
  'network effects between users who don\'t exist yet',
]

export const RAISE_RESULTS = [
  { text: '$250K from your mom\'s Roth IRA, "for exposure"', tone: 'good' },
  { text: 'Term sheet from a partner who once invested in a dog-walking DAO', tone: 'good' },
  { text: 'Sequoia passed, then immediately asked for the deck "for a friend"', tone: 'mid' },
  { text: 'a16z wants in — but only if you pivot to "AI for pet insurance"', tone: 'mid' },
  { text: 'Y Combinator accepted you into the "Spring 2025 batch" (you applied in 2024)', tone: 'good' },
  { text: 'An angel investor who is definitely your roommate\'s dad', tone: 'mid' },
  { text: 'Tiger Global offered $40M with one condition: remove all mentions of revenue', tone: 'bad' },
  { text: 'A16Z crypto division wants to tokenize your startup. You decline. They persist.', tone: 'bad' },
  { text: 'Your LinkedIn post got 400 reactions. Someone wrote a check for $15K.', tone: 'good' },
  { text: 'Every VC passed, but a16z\'s chatbot auto-responded "let\'s talk"', tone: 'bad' },
  { text: '$2M SAFE note signed by a fund whose entire thesis is "things with AI"', tone: 'good' },
  { text: 'Andreessen Horowitz offered to lead — at a 90% discount and a NDA you can\'t read', tone: 'mid' },
]

// ── Ticker / wall / stats ────────────────────────────────────

export const TICKER_ENTRIES = [
  ['NIMBUS//OS', '$4.2B', 'up'],
  ['GOBLIN CART', '$890M', 'up'],
  ['QUANTUM LUNCH', '$1.1B', 'up'],
  ['SOGGY STACK', '$12M', 'down'],
  ['VANTAGE VIBES', '$2.7B', 'up'],
  ['LOOMLY.AI', '$640M', 'up'],
  ['PARABLE CO', '$3.3B', 'up'],
  ['HEXGRID', '$78M', 'down'],
  ['CINDER MIND', '$1.9B', 'up'],
  ['YEETPAY', '$5.5B', 'up'],
  ['HALCYON HQ', '$2.1B', 'up'],
  ['TESSERA', '$430M', 'down'],
  ['DRIFTWELL', '$6.8B', 'up'],
  ['SNACKCHAIN', '$22M', 'down'],
  ['FOUNDRY.AI', '$3.6B', 'up'],
  ['PIVOT//PAY', '$1.4B', 'up'],
]

export const IDEA_WALL = [
  { name: 'GOBLIN CART', pitch: 'Uber for goblins. They tip in exposure.', val: '$2.1B' },
  { name: 'QUANTUM LUNCH', pitch: 'Schrödinger\'s meal deal. You order, it exists and doesn\'t.', val: '$890M' },
  { name: 'SOGGY STACK', pitch: 'Dev tools for soup-based applications.', val: '$12M' },
  { name: 'YEETPAY', pitch: 'Fintech that throws money at problems until they file complaints.', val: '$5.5B' },
  { name: 'SNACKCHAIN', pitch: 'A blockchain that only records what you ate. Gas fees in goldfish.', val: '$22M' },
  { name: 'VANTAGE VIBES', pitch: 'Executive coaching for people who can\'t name their feelings.', val: '$2.7B' },
  { name: 'CINDER MIND', pitch: 'Predicts burnout by analyzing your Slack message cadence.', val: '$1.9B' },
  { name: 'LOOMLY.AI', pitch: 'Generates meeting notes so you can skip the meeting.', val: '$640M' },
  { name: 'PARABLE CO', pitch: 'Turns your worst decisions into LinkedIn thought leadership.', val: '$3.3B' },
  { name: 'DRIFTWELL', pitch: 'Subscription box of stuff your houseplants definitely need.', val: '$6.8B' },
  { name: 'HEXGRID', pitch: 'Gamified spreadsheet. Losing streaks get a push notification.', val: '$78M' },
  { name: 'FOUNDRY.AI', pitch: 'Trains junior devs exclusively on legacy COBOL.', val: '$3.6B' },
  { name: 'TESSERA', pitch: 'AI that rates your nap quality and bills you for it.', val: '$430M' },
  { name: 'HALCYON HQ', pitch: 'Coworking spaces, but the Wi-Fi is a shared delusion.', val: '$2.1B' },
  { name: 'NIMBUS//OS', pitch: 'The operating system for companies that pivot weekly.', val: '$4.2B' },
  { name: 'PIVOT//PAY', pitch: 'Pays you to pivot. Terms apply. Always.', val: '$1.4B' },
]

// ── Helpers ──────────────────────────────────────────────────

export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
export const pickN = (arr, n) => {
  const copy = [...arr]
  const out = []
  while (out.length < n && copy.length) out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0])
  return out
}
export const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min
export const randFloat = (min, max) => Math.random() * (max - min) + min

export const fill = (template, vars) =>
  template.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`)

export function formatMoney(millions) {
  if (millions >= 1000) return `$${(millions / 1000).toFixed(1)}B`
  return `$${Math.round(millions)}M`
}
