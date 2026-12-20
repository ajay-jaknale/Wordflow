import fs from 'node:fs'
import path from 'node:path'

const DIST_DIR = path.resolve('dist')
const TEMPLATE = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8')
const SITE = 'https://www.getwordflow.com'

const ROUTES = [
  { path: '/', title: 'Wordflow — Free Private Online Text Utilities & Generators', desc: 'Simple, private browser-based text utilities, generators, typing test, and brain games. Everything runs locally in your browser—no signup, no uploads.' },
  { path: '/typing-test', title: 'Typing Test — Calm, Distraction-Free Speed & Rhythm | Wordflow', desc: 'Practice typing in a calm, distraction-free environment with zero live timer clutter. Measure your WPM, accuracy, and rhythm online.' },
  { path: '/qr-code-generator', title: 'Free QR Code Generator | Create Custom QR Codes Online | Wordflow', desc: 'Create free static QR codes for URLs, vCard, WiFi, email, SMS and plain text. Download high-resolution PNG, SVG, PDF or Word. Never expires, no signup.' },
  { path: '/password-generator', title: 'Free Password Generator: Strong & Random Passwords & Passphrases | Wordflow', desc: 'Instantly create strong, unique, random passwords (up to 128 characters), memorable passphrases, and PIN codes online. Runs locally in your browser.' },
  { path: '/uuid-generator', title: 'Free GUID / UUID Generator – UUID v4, v7, Bulk Online | Wordflow', desc: 'Generate GUIDs and UUIDs online free—one or bulk up to 100. Supports UUID v4 (random) and UUID v7 (time-ordered), uppercase, no-hyphen and brace formats.' },
  { path: '/unix-timestamp-converter', title: 'Unix Timestamp Converter – Epoch to Date & Time Online | Wordflow', desc: 'Convert Unix epoch timestamps (seconds or milliseconds) to human-readable UTC, local, ISO 8601 and relative time instantly. Includes live clock and quick presets.' },
  { path: '/regex-tester', title: 'Online Regex Tester & Debugger – Live JavaScript Matches | Wordflow', desc: 'Build, test, and debug JavaScript regular expressions with live match highlighting, flags (g, i, m, s), match index list, and 1-click presets.' },
  { path: '/hash-generator', title: 'Hash Generator – SHA-256, SHA-512, SHA-384 & SHA-1 Checksum | Wordflow', desc: 'Generate SHA-256, SHA-512, SHA-384 and SHA-1 hashes locally in your browser. Includes uppercase toggle and built-in checksum compare/verify tool.' },
  { path: '/uppercase-to-lowercase', title: 'Uppercase to Lowercase Converter – Free Online Tool | Wordflow', desc: 'Convert ALL CAPS uppercase text to lowercase instantly in your browser. Free, fast, private one-click case converter with copy button.' },
  { path: '/speaking-time-calculator', title: 'Speaking Speed Calculator & Speech Time Estimator (Free) | Wordflow', desc: 'Calculate how long your speech, presentation, or script will take to read aloud based on word count and speaking speed (WPM). Free and private.' },
  { path: '/readability-checker', title: 'Readability Checker – Free Flesch-Kincaid Score Tool | Wordflow', desc: 'Check readability score, grade level, and sentence length of essays, blogs, and scripts instantly in your browser.' },
  { path: '/twitter-character-counter', title: 'X (Twitter) 280-Character Counter – Free Online Tool | Wordflow', desc: 'Check post lengths against the 280-character X (Twitter) limit with live progress tracking. Free, private, runs locally.' },
  { path: '/games', title: '5 Free Browser Brain Games – No Login | Wordflow', desc: 'Take a 2-minute cognitive break. Play Word Guess, Word Connections, Mini Sudoku, Zen 2048 & Reaction Speed tests free in your browser—no sign-up.' },
  { path: '/word-guess', title: 'Word Guess – Free Daily Browser Word Game | Wordflow', desc: 'Play Word Guess free in your browser with no login or ads clutter.' },
  { path: '/word-connections', title: 'Word Connections – Free Category Puzzle Game | Wordflow', desc: 'Group related words into four hidden categories. Free browser game, no signup.' },
  { path: '/mini-sudoku', title: 'Mini Sudoku – Free Quick Logic Puzzle | Wordflow', desc: 'Play quick Mini Sudoku puzzles directly in your browser. Free and distraction-free.' },
  { path: '/zen-2048', title: 'Zen 2048 – Calm Minimalist Number Puzzle | Wordflow', desc: 'Play a calm, distraction-free version of 2048 in your browser. No sign-up.' },
  { path: '/cognitive-reflex', title: 'Cognitive Reflex – Free Reaction Speed Test | Wordflow', desc: 'Test your reaction time in milliseconds right in your browser. Free, instant, no login.' },
]

function esc(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

for (const route of ROUTES) {
  const canonical = `${SITE}${route.path === '/' ? '/' : route.path}`
  const pageName = route.title.split('–')[0].split('|')[0].trim()

  const graph = [
    {
      '@type': 'WebApplication',
      name: pageName,
      url: canonical,
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description: route.desc,
    },
  ]

  // 1. BreadcrumbList (skip on homepage)
  if (route.path !== '/') {
    const crumbs = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    ]
    if (route.section) {
      crumbs.push({
        '@type': 'ListItem',
        position: 2,
        name: route.section,
        item: `${SITE}${route.sectionPath || '/'}`,
      })
      crumbs.push({ '@type': 'ListItem', position: 3, name: pageName, item: canonical })
    } else {
      crumbs.push({ '@type': 'ListItem', position: 2, name: pageName, item: canonical })
    }

    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs,
    })
  }

  // 2. FAQPage (only for routes where you include a `faqs` array)
  if (Array.isArray(route.faqs) && route.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: route.faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    })
  }

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  }).replace(/</g, '\\u003c')

  let html = TEMPLATE
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(route.title)}</title>`)
    .replace(/<meta\s+name="description"[^>]*>/i, `<meta name="description" content="${esc(route.desc)}" />`)

  html = html
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
    .replace(
      /<\/head>/i,
      `  <link rel="canonical" href="${canonical}" />\n` +
        `  <meta property="og:title" content="${esc(route.title)}" />\n` +
        `  <meta property="og:description" content="${esc(route.desc)}" />\n` +
        `  <meta property="og:url" content="${canonical}" />\n` +
        `  <meta property="og:type" content="website" />\n` +
        `  <script type="application/ld+json">${jsonLd}</script>\n` +
        `</head>`
    )

  const targetDir = route.path === '/' ? DIST_DIR : path.join(DIST_DIR, route.path.slice(1))
  fs.mkdirSync(targetDir, { recursive: true })
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8')
}


console.log(`Prerendered SEO heads & JSON-LD for ${ROUTES.length} routes.`)
