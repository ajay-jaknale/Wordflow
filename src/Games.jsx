import React, { useState, useEffect, useCallback } from 'react'
import { ArrowLeft, ArrowUpRight, Gamepad2, RotateCcw, Sparkles, Trophy, Volume2, VolumeX } from 'lucide-react'
import { AdContainer } from './App'

export const GAMES_LIST = [
  {
    id: 'word-guess', path: '/word-guess', name: 'Word Guess', description: '5-letter daily & unlimited word puzzle with streak tracking.', badge: 'Daily', time: '2 min', tags: ['wordle', 'word', 'puzzle', 'daily'],
    seoTitle: 'Word Guess: Daily & Unlimited 5-Letter Word Game | Wordflow', seoDesc: 'Play daily 5-letter word puzzles or unlimited practice across 300+ words and 3 difficulty levels. Instant browser play with streak tracking and no login.',
    about: 'Word Guess is a fast, distraction-free 5-letter deduction puzzle designed for quick mental warm-ups. Whether you want a single Daily challenge synced across the calendar or Unlimited practice across Amateur, Medium, and Expert vocabularies, every round runs locally in your browser with automatic streak and win-rate tracking.',
    howToPlay: [
      'Type any valid 5-letter English word using your physical keyboard or the on-screen keypad and press Enter.',
      'Green tiles mean the letter is in the secret word and in the exact right position.',
      'Amber tiles mean the letter belongs in the secret word, but in a different spot.',
      'Muted gray tiles mean the letter does not appear anywhere in today’s target word.',
      'Solve the word within 6 attempts, or switch between Daily and Unlimited modes anytime.'
    ],
    faqs: [
      { q: 'What is the difference between Daily and Unlimited mode?', a: 'Daily mode gives everyone the same secret word each day and saves your board progress automatically. Unlimited mode lets you play back-to-back puzzles without repeating words you have already solved.' },
      { q: 'How do Amateur, Medium, and Expert levels differ?', a: 'Amateur draws from everyday 5-letter words, Medium introduces broader vocabulary, and Expert challenges you with trickier letter patterns and less common words.' },
      { q: 'Are my win streaks and stats saved privately?', a: 'Yes, your streak, win percentage, and daily board progress are stored locally in your browser—no sign-up or account required.' }
    ]
  },
  {
    id: 'word-connections', path: '/word-connections', name: 'Word Connections', description: 'Group 16 words into 4 hidden categories before 4 mistakes.', badge: 'Daily', time: '3 min', tags: ['connections', 'group', 'words', 'nyt'],
    seoTitle: 'Word Connections: Group 16 Words Into 4 Categories | Wordflow', seoDesc: 'Spot the hidden link and sort 16 words into 4 categories before 4 mistakes. Daily and unlimited puzzles in Amateur, Medium & Expert modes—no sign-up.',
    about: 'Word Connections challenges your lateral thinking and pattern recognition by presenting 16 seemingly unrelated words that secretly divide into 4 clean groups of 4. Watch out for overlapping red herrings and double meanings before submitting your guess.',
    howToPlay: [
      'Scan the 16-word grid and look for a shared theme, wordplay link, or category connecting exactly 4 words.',
      'Tap 4 words to highlight them, then click "Submit Group" to test your connection.',
      'Use "Shuffle" to rearrange the board layout whenever you need a fresh visual perspective.',
      'If 3 of your 4 selected words belong together, a "One away!" hint will alert you.',
      'Uncover all 4 color-coded categories before running out of your 4 mistake dots.'
    ],
    faqs: [
      { q: 'What does "One away!" mean when I submit 4 words?', a: 'It means 3 of your selected tiles belong to the same hidden category and only 1 word needs to be swapped out.' },
      { q: 'Can I play more than one Connections puzzle a day?', a: 'Yes! Switch from Daily to Unlimited in the top-left bar to play fresh boards across Amateur, Medium, and Expert difficulties.' },
      { q: 'Why do some words seem to fit more than one category?', a: 'Puzzles intentionally include overlap traps where a word fits two themes, so check that all 4 remaining groups still work cleanly.' }
    ]
  },
  {
    id: 'mini-sudoku', path: '/mini-sudoku', name: 'Mini Sudoku', description: '6×6 commute mode & classic 9×9 focus logic grids.', badge: '6×6 / 9×9', time: '5 min', tags: ['sudoku', 'numbers', 'logic', 'grid'],
    seoTitle: 'Mini Sudoku Online: Fast 6×6 & Classic 9×9 Grids | Wordflow', seoDesc: 'Solve quick 6×6 commute Sudoku or classic 9×9 logic grids with pencil notes, mistake highlights, and auto-save. Free instant play in your browser.',
    about: 'Mini Sudoku offers both rapid 6×6 commute grids for a 2-to-5-minute logic break and full 9×9 classic boards for deeper concentration. Built with peer row/column/box highlighting, pencil notes, and automatic browser save states so you never lose an in-progress grid.',
    howToPlay: [
      'Click any empty cell on the frosted grid, then type a number on your keyboard or tap the on-screen numpad.',
      'In 6×6 Commute mode, fill every row, column, and 2×3 box with the digits 1 through 6 without repeats.',
      'In 9×9 Classic mode, fill every row, column, and 3×3 box with the digits 1 through 9 without repeats.',
      'Toggle "Notes: ON" to jot down candidate numbers inside uncertain cells before committing an answer.',
      'Use Arrow keys to glide across cells and Backspace or "Erase" to clear any entry.'
    ],
    faqs: [
      { q: 'What is 6×6 Commute Sudoku?', a: 'It is a compact 36-cell Sudoku variant divided into six 2×3 boxes using numbers 1–6, designed to be solved in 2 to 4 minutes.' },
      { q: 'Does Mini Sudoku save my progress if I switch tools?', a: 'Yes, your current grid, timer, pencil notes, and total solved counter auto-save in your browser automatically.' },
      { q: 'How do pencil notes work?', a: 'Click "Notes: OFF" to switch it to "Notes: ON", then enter multiple small candidate digits inside any blank square to track possibilities.' }
    ]
  },
  {
    id: 'zen-2048', path: '/zen-2048', name: 'Zen 2048', description: 'Smooth sliding number tile merger with auto-saved state.', badge: 'Endless', time: '3 min', tags: ['2048', 'tiles', 'math', 'swipe'],
    seoTitle: 'Zen 2048: Smooth Sliding Number Puzzle & Undo | Wordflow', seoDesc: 'Merge matching number tiles to reach 2048 in a calm, eye-comfort interface with 1-step Undo, keyboard or swipe controls, and auto-saved high scores.',
    about: 'Zen 2048 reimagines the classic sliding tile merger with a calm, eye-comfort color progression designed to eliminate harsh neon glare in both light and dark modes. Includes 1-step Undo protection and automatic board persistence.',
    howToPlay: [
      'Use Arrow keys, WASD, or swipe in any direction on touchscreens to slide all tiles across the 4×4 board.',
      'When two tiles with the exact same number collide, they merge into a single tile worth their combined sum.',
      'After every valid slide, a new 2 or 4 tile spawns in an open square.',
      'Keep a high-value corner anchor and build descending chains to reach the 2048 tile—and choose "Keep Going" to push even higher.',
      'Made a misclick? Hit "Undo" to step back one move.'
    ],
    faqs: [
      { q: 'Can I keep playing after reaching the 2048 tile?', a: 'Yes! When you merge your first 2048 tile, click "Keep Going" on the banner to continue chasing 4096, 8192, and higher scores.' },
      { q: 'How does the Undo button work?', a: 'Undo reverts your previous slide and restores your score from one move ago, helping prevent accidental corner breaks.' },
      { q: 'Does Zen 2048 work on mobile phones and trackpads?', a: 'Yes, it supports touch swipes directly on the board alongside Arrow keys and WASD on desktop keyboards.' }
    ]
  },
  {
    id: 'cognitive-reflex', path: '/cognitive-reflex', name: 'Cognitive Reflex', description: 'Reaction speed (ms) and visual sequence memory benchmarks.', badge: 'Benchmark', time: '1 min', tags: ['reaction', 'reflex', 'memory', 'speed', 'ms'],
    seoTitle: 'Cognitive Reflex: Reaction Speed (ms) & Memory Test | Wordflow', seoDesc: 'Measure your visual reaction time in milliseconds and test working memory with 3×3 sequence benchmarks. Instant browser test—no sign-up required.',
    about: 'Cognitive Reflex combines two clean neurological micro-benchmarks in one tool: a millisecond visual reaction timer and a 3×3 working-memory sequence test. Ideal for checking alertness before deep work or taking an active 60-second mental reset.',
    howToPlay: [
      'In Reaction Speed (ms), click the pad or press Space to begin, then hold steady while the pad glows warm amber.',
      'The moment the pad shifts to sage green, click or press Space as fast as possible to record your millisecond score.',
      'Complete 5 rounds to view your rolling 5-attempt average alongside your all-time personal best.',
      'Switch to "Sequence Memory" to watch tiles illuminate on the 3×3 grid, then tap the exact pattern back as each level adds one more step.'
    ],
    faqs: [
      { q: 'What is a good visual reaction time in milliseconds?', a: 'Most desktop and laptop users average between 200 ms and 270 ms, while scores under 200 ms indicate sharp visual alertness.' },
      { q: 'Why does clicking during the amber phase say "Too Early!"?', a: 'Clicking before the color changes prevents anticipation guessing so your millisecond average reflects true visual reaction speed.' },
      { q: 'Can I use the Spacebar instead of a mouse click?', a: 'Yes! In Reaction Speed mode, pressing Space starts rounds and triggers your reaction response with minimal hardware latency.' }
    ]
  },
]

const shuffleArr = (arr) => [...arr].sort(() => Math.random() - 0.5)
const isGameRoute = () => ['/games', ...GAMES_LIST.map((g) => `/${g.id}`)].includes(window.location.pathname)

// ==========================================
// REAL .WAV SWITCH SOUND ENGINE (/public/sounds/<preset>/1..3.wav)
// ==========================================
export const SOUND_PRESETS = [
  { id: 'cherrymx_black', label: 'MX Black' },
  { id: 'cherrymx_blue', label: 'MX Blue' },
  { id: 'cherrymx_brown', label: 'MX Brown' },
  { id: 'nk_creams', label: 'NK Creams' },
  { id: 'typewriter', label: 'Typewriter' },
]

const wavCache = {}
const playKeySound = (enabled, preset = 'nk_creams') => {
  if (!enabled || typeof window === 'undefined') return
  const validPreset = SOUND_PRESETS.some((p) => p.id === preset) ? preset : 'nk_creams'
  const idx = Math.floor(Math.random() * 3) + 1
  const src = `/sounds/${validPreset}/${idx}.wav`
  try {
    if (!wavCache[src]) wavCache[src] = new Audio(src)
    const audio = wavCache[src].cloneNode()
    audio.volume = 0.65
    audio.play().catch(() => {})
  } catch {}
}

let audioCtx = null
const playSfx = (enabled, type = 'tap') => {
  if (!enabled || typeof window === 'undefined') return
  if (!audioCtx) { const Ctx = window.AudioContext || window.webkitAudioContext; if (Ctx) audioCtx = new Ctx() }
  if (!audioCtx) return
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {})
  const t = audioCtx.currentTime
  const tone = (f, ef, d, v, w = 'sine', del = 0) => {
    const o = audioCtx.createOscillator(), g = audioCtx.createGain()
    o.type = w; o.frequency.setValueAtTime(f, t + del); if (ef) o.frequency.exponentialRampToValueAtTime(ef, t + del + d)
    g.gain.setValueAtTime(v, t + del); g.gain.exponentialRampToValueAtTime(0.001, t + del + d)
    o.connect(g); g.connect(audioCtx.destination); o.start(t + del); o.stop(t + del + d + 0.01)
  }
  if (type === 'tap') tone(420, 310, 0.05, 0.06)
  else if (type === 'merge') tone(320, 520, 0.09, 0.08, 'triangle')
  else if (type === 'match') { tone(440, 554, 0.12, 0.08); tone(659, 880, 0.16, 0.08, 'sine', 0.08) }
  else if (type === 'error') { tone(195, 155, 0.07, 0.045, 'sine', 0); tone(150, 120, 0.09, 0.04, 'sine', 0.065) }
  else if (type === 'go') tone(680, 880, 0.08, 0.09)
  else if (type === 'win') [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, null, 0.18, 0.08, 'triangle', i * 0.08))
}

// ==========================================
// GAME 1: WORD GUESS
// ==========================================
const WORD_BANKS = {
  amateur: ['ABOUT','ABOVE','AFTER','AGAIN','APPLE','BEACH','BEGIN','BLACK','BLOCK','BOARD','BRAIN','BREAD','BREAK','BRING','BROWN','BUILD','CHAIR','CHEAP','CHECK','CHILD','CLEAN','CLEAR','CLOCK','CLOSE','CLOUD','COLOR','COVER','CREAM','CROSS','CROWD','DANCE','DRINK','DRIVE','EARLY','EARTH','EMPTY','ENJOY','ENTER','EQUAL','ERROR','EVENT','EVERY','FIELD','FIGHT','FINAL','FIRST','FLOOR','FOCUS','FORCE','FRAME','FRESH','FRONT','FRUIT','GLASS','GRASS','GREAT','GREEN','GROUP','GUARD','GUESS','HAPPY','HEART','HEAVY','HORSE','HOTEL','HOUSE','HUMAN','IMAGE','INDEX','INNER','INPUT','ISSUE','JUDGE','KNIFE','LARGE','LAUGH','LEARN','LEVEL','LIGHT','LIMIT','LOCAL','LUCKY','LUNCH','MAGIC','MAJOR','MATCH','METAL','MODEL','MONEY','MONTH','MOTOR','MOUSE','MUSIC','NIGHT','NOISE','NORTH','NOVEL','OCEAN','OFFER','ORDER','OTHER','OWNER','PAINT','PANEL','PAPER','PARTY','PEACE','PHONE','PHOTO','PIECE','PILOT','PLACE','PLAIN','PLANE','PLANT','PLATE','POINT','POWER','PRESS','PRICE'],
  medium: ['ACORN','ADEPT','AGILE','AISLE','ALARM','ALBUM','ALERT','ALGAE','ALIAS','ALIBI','ALIEN','ALIGN','ALLOY','ALOFT','ALTAR','AMBER','AMPLE','ANGEL','ANGLE','ANVIL','APRON','ARENA','ARGUE','ARISE','ARMOR','AROMA','ARROW','ASSET','ATLAS','ATTIC','AUDIO','AUDIT','AVOID','AWAKE','AWARD','BADGE','BAKER','BASIC','BASIN','BATCH','BEARD','BEAST','BENCH','BERRY','BIRTH','BLADE','BLAME','BLANK','BLAST','BLAZE','BLEAK','BLEND','BLESS','BLIND','BLINK','BLOOM','BLOWN','BLUNT','BOAST','BONUS','BOOST','BOUND','BRACE','BRAID','BRAKE','BRAND','BRASS','BRAVE','BRICK','BRIDE','BRIEF','BRISK','BROAD','BROOK','BRUSH','CABIN','CABLE','CAMEL','CANAL','CANDY','CARGO','CARVE','CATCH','CAUSE','CEDAR','CHAIN','CHALK','CHAMP','CHANT','CHAOS','CHARM','CHART','CHASE','CHESS','CHEST','CHIEF','CHILL','CHOIR','CHORD','CIVIL','CLAIM','CLASH','CLASP','CLIFF','CLIMB','CLOAK','COACH','COAST','CORAL','COUCH','COUNT','COURT','CRAFT','CRANE','CRASH','CRAWL','CREST','CRISP','CROWN','CRUSH'],
  expert: ['ABYSS','AFFIX','APHID','ASKED','AXIOM','AZURE','BANJO','BAYOU','BICEP','BLITZ','BOGUS','BOOZY','BOXER','CACTI','CAULK','CHAFE','CHASM','CIVIC','CLUNG','COYLY','CRAZE','CRONY','CRYPT','CYNIC','DEBUG','DECOY','DITTO','DODGE','DOWRY','DWARF','EJECT','ELFIN','EPOCH','EPOXY','EQUIP','EVOKE','EXALT','EXILE','FJORD','FLAKY','FLASK','FLUFF','FOYER','FRAIL','FRITZ','FROST','FUDGE','GAUZE','GECKO','GHOST','GIPSY','GIZMO','GLYPH','GNOME','GOUGE','GRIEF','GRIMY','GROWL','GUILD','GUISE','GULCH','HASTE','HAVOC','HAZEL','HELIX','HOARD','HUMID','HYENA','ICILY','IGLOO','INERT','IRONY','IVORY','JAUNT','JAZZY','JELLY','JERKY','JOKER','JOLLY','JOUST','JUMBO','KAYAK','KEBAB','KHAKI','KIOSK','KNACK','KNAVE','KNEEL','KNOCK','KNOLL','KOALA','LABEL','LAPSE','LATCH','LEDGE','LEMON','LILAC','LIMBO','LLAMA','LOFTY','LUCID','LYMPH','LYRIC','MACAW','MAIZE','MAMBO','MANGO','MANOR','MAPLE','MARSH','MAXIM','MECCA','MIRTH','MOGUL','MOSSY','MUCUS','MURAL','MYRRH','NAIVE','NYMPH'],
}
const KEYBOARD_ROWS = [['Q','W','E','R','T','Y','U','I','O','P'], ['A','S','D','F','G','H','J','K','L'], ['ENTER','Z','X','C','V','B','N','M','⌫']]
const getDailyWord = (lvl) => (WORD_BANKS[lvl] || WORD_BANKS.medium)[Math.abs(Math.floor((Date.now() - 1767225600000) / 86400000) + (lvl === 'amateur' ? 0 : lvl === 'medium' ? 37 : 73)) % 120]
const getNextUnseenWord = (lvl, ex) => {
  const pool = WORD_BANKS[lvl] || WORD_BANKS.medium
  let used = []; try { used = JSON.parse(localStorage.getItem('wf-wordguess-used'))?.[lvl] || [] } catch {}
  let avail = pool.filter((w) => !used.includes(w) && w !== ex)
  if (!avail.length) { used = []; avail = pool.filter((w) => w !== ex) }
  const picked = avail[Math.floor(Math.random() * avail.length)]
  try { const all = JSON.parse(localStorage.getItem('wf-wordguess-used')) || {}; localStorage.setItem('wf-wordguess-used', JSON.stringify({ ...all, [lvl]: [...used, picked] })) } catch {}
  return picked
}
function evaluateGuess(g, t) {
  const res = Array(5).fill('miss'), chars = t.split(''), used = Array(5).fill(false)
  for (let i = 0; i < 5; i++) if (g[i] === chars[i]) { res[i] = 'correct'; used[i] = true }
  for (let i = 0; i < 5; i++) { if (res[i] === 'correct') continue; const idx = chars.findIndex((c, j) => !used[j] && c === g[i]); if (idx !== -1) { res[i] = 'present'; used[idx] = true } }
  return res
}

function WordGuessGame({ soundOn, soundPreset }) {
  const [level, setLevel] = useState('amateur'), [mode, setMode] = useState('daily'), [targetWord, setTargetWord] = useState(() => getDailyWord('amateur'))
  const [guesses, setGuesses] = useState(() => { try { const s = JSON.parse(localStorage.getItem('wf-wordguess-daily-amateur')); return s?.word === getDailyWord('amateur') ? s.guesses || [] : [] } catch { return [] } })
  const [currentGuess, setCurrentGuess] = useState(''), [toast, setToast] = useState('')
  const [stats, setStats] = useState(() => { try { return JSON.parse(localStorage.getItem('wf-wordguess-stats')) || { played: 0, won: 0, streak: 0 } } catch { return { played: 0, won: 0, streak: 0 } } })

  const isWon = guesses.includes(targetWord), isLost = !isWon && guesses.length >= 6, isGameOver = isWon || isLost
  const showToast = (m) => { setToast(m); setTimeout(() => setToast(''), 2000) }
  useEffect(() => { if (mode === 'daily') localStorage.setItem(`wf-wordguess-daily-${level}`, JSON.stringify({ word: targetWord, guesses })) }, [guesses, targetWord, mode, level])

  const submitGuess = useCallback(() => {
    if (isGameOver) return
    if (currentGuess.length < 5) { playSfx(soundOn, 'error'); return showToast('Enter 5 letters') }
    playKeySound(soundOn, soundPreset)
    const next = [...guesses, currentGuess]; setGuesses(next); setCurrentGuess('')
    if (currentGuess === targetWord) { playSfx(soundOn, 'win'); const s = { played: stats.played + 1, won: stats.won + 1, streak: stats.streak + 1 }; setStats(s); localStorage.setItem('wf-wordguess-stats', JSON.stringify(s)) }
    else if (next.length >= 6) { playSfx(soundOn, 'error'); const s = { played: stats.played + 1, won: stats.won, streak: 0 }; setStats(s); localStorage.setItem('wf-wordguess-stats', JSON.stringify(s)) }
  }, [currentGuess, guesses, isGameOver, soundOn, soundPreset, stats, targetWord])

  const handleKey = useCallback((k) => {
    if (isGameOver) return
    if (k === 'ENTER') submitGuess()
    else if (k === '⌫' || k === 'BACKSPACE') { if (currentGuess.length) { playKeySound(soundOn, soundPreset); setCurrentGuess((p) => p.slice(0, -1)) } }
    else if (/^[A-Z]$/.test(k) && currentGuess.length < 5) { playKeySound(soundOn, soundPreset); setCurrentGuess((p) => p + k) }
  }, [currentGuess.length, isGameOver, soundOn, soundPreset, submitGuess])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName) || !isGameRoute()) return
      const k = e.key.toUpperCase(); if (k === 'ENTER' || k === 'BACKSPACE' || /^[A-Z]$/.test(k)) { e.preventDefault(); handleKey(k) }
    }
    window.addEventListener('keydown', onKeyDown); return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleKey])

  const loadBoard = (nl, nm) => {
    playSfx(soundOn, 'tap'); setCurrentGuess('')
    if (nm === 'daily') { const d = getDailyWord(nl); setTargetWord(d); try { const s = JSON.parse(localStorage.getItem(`wf-wordguess-daily-${nl}`)); setGuesses(s?.word === d ? s.guesses || [] : []) } catch { setGuesses([]) } }
    else { setTargetWord(getNextUnseenWord(nl, targetWord)); setGuesses([]) }
  }
  const startNextWord = () => { playSfx(soundOn, 'tap'); setMode('unlimited'); setTargetWord(getNextUnseenWord(level, targetWord)); setGuesses([]); setCurrentGuess('') }

  const keyStatuses = {}; guesses.forEach((g) => evaluateGuess(g, targetWord).forEach((st, i) => { const c = g[i]; if (st === 'correct') keyStatuses[c] = 'correct'; else if (st === 'present' && keyStatuses[c] !== 'correct') keyStatuses[c] = 'present'; else if (st === 'miss' && !keyStatuses[c]) keyStatuses[c] = 'miss' }))
  const matchedPos = Array(5).fill(false); guesses.forEach((g) => g.split('').forEach((c, i) => { if (c === targetWord[i]) matchedPos[i] = true }))
  const guessedSet = new Set(guesses.join('').split(''))
  const [copiedShare, setCopiedShare] = useState(false)
  const shareWordGuess = () => {
    const rows = guesses.map((g) =>
      evaluateGuess(g, targetWord)
        .map((st) => (st === 'correct' ? '🟩' : st === 'present' ? '🟨' : '⬛'))
        .join('')
    )
    const header = `Wordflow Word Guess (${mode === 'daily' ? 'Daily' : 'Unlimited'} · ${level}) ${isWon ? guesses.length : 'X'}/6`
    const text = `${header}\n${rows.join('\n')}\nhttps://www.getwordflow.com/word-guess`
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedShare(true)
      setTimeout(() => setCopiedShare(false), 2000)
    })
  }
  const getTileStyle = (st, has) => st === 'correct' ? { background: '#4E9F7A', borderColor: '#4E9F7A', color: '#FFF' } : st === 'present' ? { background: '#D99B26', borderColor: '#D99B26', color: '#181615' } : st === 'miss' ? { background: 'var(--surface-2)', borderColor: 'var(--line)', color: 'var(--muted)', opacity: 0.7 } : { background: 'var(--surface-solid)', borderColor: has ? 'var(--accent)' : 'var(--line)', color: 'var(--text)' }

  return (
    <div className="panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '24px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: '10px', borderBottom: '1px solid var(--line)', paddingBottom: '14px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
          <button className={`filter-chip ${mode === 'daily' ? 'selected' : ''}`} onClick={() => { setMode('daily'); loadBoard(level, 'daily') }}>Daily</button>
          <button className={`filter-chip ${mode === 'unlimited' ? 'selected' : ''}`} onClick={() => { setMode('unlimited'); loadBoard(level, 'unlimited') }}>Unlimited</button>
          <span style={{ color: 'var(--line)', margin: '0 2px' }}>|</span>
          {[['amateur', 'Amateur'], ['medium', 'Medium'], ['expert', 'Expert']].map(([id, lbl]) => <button key={id} className={`filter-chip ${level === id ? 'selected' : ''}`} onClick={() => { setLevel(id); loadBoard(id, mode) }}>{lbl}</button>)}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '12px', color: 'var(--muted)' }}>
          <span><Trophy size={13} style={{ verticalAlign: '-2px', color: '#D99B26' }} /> Streak: <strong style={{ color: 'var(--text)' }}>{stats.streak}</strong></span>
          <span>Win: <strong style={{ color: 'var(--text)' }}>{stats.played ? Math.round((stats.won / stats.played) * 100) : 0}%</strong></span>
          {mode === 'unlimited' && <button className="button" onClick={startNextWord} style={{ padding: '5px 10px', fontSize: '11px' }}><RotateCcw size={12} /> New Word</button>}
        </div>
      </div>

      {!isGameOver && <div style={{ minHeight: '24px', display: 'flex', alignItems: 'center' }}>{toast ? <span style={{ background: 'var(--text)', color: 'var(--surface-solid)', padding: '4px 12px', borderRadius: '99px', fontSize: '12px', fontWeight: '600' }}>{toast}</span> : <span style={{ fontSize: '12px', color: 'var(--muted)' }}>Level: <strong style={{ color: 'var(--text)', textTransform: 'capitalize' }}>{level}</strong> · Type a 5-letter word and press Enter</span>}</div>}

      <div style={{ display: 'grid', gridTemplateRows: 'repeat(6, 1fr)', gap: '7px' }}>
        {Array.from({ length: 6 }).map((_, r) => {
          const sub = guesses[r], word = sub || (r === guesses.length && !isGameOver ? currentGuess.padEnd(5, ' ') : '     '), evals = sub ? evaluateGuess(sub, targetWord) : []
          return <div key={r} style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '7px' }}>{word.split('').map((ch, c) => <div key={c} style={{ width: '50px', height: '50px', borderRadius: '10px', border: '1.5px solid', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: '700', transition: 'all 0.18s ease', ...getTileStyle(evals[c], Boolean(ch.trim())) }}>{ch.trim()}</div>)}</div>
        })}
      </div>

      {isGameOver && (
        <div style={{ width: '100%', maxWidth: '420px', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface-2)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <strong style={{ fontSize: '15px', color: isWon ? '#4E9F7A' : 'var(--text)' }}>{isWon ? `Solved in ${guesses.length}/6 tries!` : 'Out of tries!'}</strong>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text)' }}>The word was <strong style={{ letterSpacing: '1.5px', color: 'var(--accent)' }}>{targetWord}</strong>.</p>
          <p style={{ margin: 0, fontSize: '12px', color: 'var(--muted)' }}>You uncovered <strong style={{ color: 'var(--text)' }}>{targetWord.split('').filter((c) => guessedSet.has(c)).length} of 5</strong> letters ({matchedPos.filter(Boolean).length} in exact position).</p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '6px' }}>
            <button className="button" onClick={shareWordGuess}>{copiedShare ? 'Copied!' : 'Share Result'}</button>
            <button className="button primary" onClick={startNextWord}><Sparkles size={14} /> Try Next Word</button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%', maxWidth: '460px', marginTop: '4px' }}>
        {KEYBOARD_ROWS.map((row, r) => (
          <div key={r} style={{ display: 'flex', justifyContent: 'center', gap: '5px' }}>
            {row.map((k) => {
              const st = keyStatuses[k], wide = k === 'ENTER' || k === '⌫'
              const kStyle = st === 'correct' ? { background: '#4E9F7A', color: '#FFF', borderColor: '#4E9F7A' } : st === 'present' ? { background: '#D99B26', color: '#181615', borderColor: '#D99B26' } : st === 'miss' ? { background: 'var(--surface-2)', color: 'var(--muted)', opacity: 0.45, borderColor: 'var(--line)' } : { background: 'var(--surface-2)', color: 'var(--text)', borderColor: 'var(--line)' }
              return <button key={k} type="button" onClick={() => handleKey(k)} style={{ flex: wide ? '1.5' : '1', height: '42px', borderRadius: '8px', border: '1px solid', fontSize: wide ? '11px' : '13px', fontWeight: '700', cursor: 'pointer', transition: 'all 0.15s ease', ...kStyle }}>{k}</button>
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

// ==========================================
// GAME 2: WORD CONNECTIONS
// ==========================================
const CONN_TIERS = [{ bg: '#4E9F7A', text: '#FFF' }, { bg: '#D99B26', text: '#181615' }, { bg: '#5C7AEA', text: '#FFF' }, { bg: '#C96A5B', text: '#FFF' }]
const CONNECTIONS_BANKS = {
  amateur: [
    { id: 'a1', groups: [{ title: 'CITRUS FRUITS', words: ['LEMON', 'LIME', 'ORANGE', 'POMELO'] }, { title: 'PLANETS', words: ['MARS', 'VENUS', 'SATURN', 'NEPTUNE'] }, { title: 'HAND TOOLS', words: ['HAMMER', 'WRENCH', 'PLIERS', 'CHISEL'] }, { title: 'SHADES OF BLUE', words: ['NAVY', 'COBALT', 'AZURE', 'INDIGO'] }] },
    { id: 'a2', groups: [{ title: 'STRING INSTRUMENTS', words: ['VIOLIN', 'CELLO', 'HARP', 'BANJO'] }, { title: 'WEATHER PHENOMENA', words: ['SLEET', 'HAIL', 'DRIZZLE', 'FOG'] }, { title: 'BREAKFAST FOODS', words: ['WAFFLE', 'OMELET', 'TOAST', 'MUFFIN'] }, { title: 'PRECIOUS STONES', words: ['RUBY', 'OPAL', 'TOPAZ', 'JADE'] }] },
    { id: 'a3', groups: [{ title: 'KITCHEN APPLIANCES', words: ['BLENDER', 'TOASTER', 'MIXER', 'KETTLE'] }, { title: 'CARD GAMES', words: ['POKER', 'BRIDGE', 'RUMMY', 'SPADES'] }, { title: 'TREE SPECIES', words: ['MAPLE', 'CEDAR', 'BIRCH', 'WILLOW'] }, { title: 'FABRIC TYPES', words: ['DENIM', 'LINEN', 'VELVET', 'SILK'] }] },
    { id: 'a4', groups: [{ title: 'BOARD GAME PIECES', words: ['DICE', 'PAWN', 'TOKEN', 'SPINNER'] }, { title: 'COFFEE DRINKS', words: ['LATTE', 'MOCHA', 'ESPRESSO', 'AMERICANO'] }, { title: 'UNITS OF TIME', words: ['SECOND', 'MINUTE', 'DECADE', 'CENTURY'] }, { title: 'OCEAN CREATURES', words: ['WHALE', 'DOLPHIN', 'OCTOPUS', 'SEAHORSE'] }] },
  ],
  medium: [
    { id: 'm1', groups: [{ title: 'THINGS WITH RINGS', words: ['SATURN', 'CIRCUS', 'TREE', 'BOXING'] }, { title: 'WORDS BEFORE "LIGHT"', words: ['FLASH', 'SPOT', 'MOON', 'TRAFFIC'] }, { title: 'TYPES OF PASTA', words: ['PENNE', 'FUSILLI', 'ORZO', 'RIGATONI'] }, { title: 'COMPUTER KEYS', words: ['SHIFT', 'ENTER', 'ESCAPE', 'CONTROL'] }] },
    { id: 'm2', groups: [{ title: 'THINGS THAT CAN BE PICKED', words: ['LOCK', 'GUITAR', 'NOSE', 'POCKET'] }, { title: 'SYNONYMS FOR FAST', words: ['SWIFT', 'BRISK', 'RAPID', 'FLEET'] }, { title: 'PARTS OF A BOOK', words: ['SPINE', 'INDEX', 'CHAPTER', 'PREFACE'] }, { title: 'THINGS WITH TEETH', words: ['COMB', 'GEAR', 'ZIPPER', 'SAW'] }] },
    { id: 'm3', groups: [{ title: 'WORDS AFTER "FIRE"', words: ['PLACE', 'WORKS', 'FLY', 'ESCAPE'] }, { title: 'MEASURES OF PAPER', words: ['REAM', 'QUIRE', 'SHEET', 'FOLIO'] }, { title: 'THINGS YOU CAN PITCH', words: ['TENT', 'IDEA', 'BASEBALL', 'VOICE'] }, { title: 'GREEK LETTERS', words: ['ALPHA', 'DELTA', 'SIGMA', 'OMEGA'] }] },
    { id: 'm4', groups: [{ title: 'THINGS WITH KEYS', words: ['PIANO', 'MAP', 'FLORIDA', 'KEYBOARD'] }, { title: 'SYNONYMS FOR CALM', words: ['SERENE', 'PLACID', 'TRANQUIL', 'COMPOSED'] }, { title: 'WORDS BEFORE "BOARD"', words: ['CHALK', 'SKATE', 'DASH', 'CARD'] }, { title: 'CAMERA PARTS', words: ['LENS', 'SHUTTER', 'SENSOR', 'FLASH'] }] },
  ],
  expert: [
    { id: 'e1', groups: [{ title: 'PALINDROMES', words: ['LEVEL', 'RADAR', 'CIVIC', 'KAYAK'] }, { title: 'THINGS THAT ARE "CRANES"', words: ['BIRD', 'MACHINE', 'NECK STRETCH', 'ORIGAMI'] }, { title: 'HIDDEN BODY PARTS AT START', words: ['CHINATOWN', 'ARMPIT', 'EARDRUM', 'KNEECAP'] }, { title: 'WORDS BEFORE "HOUSE"', words: ['GREEN', 'POWER', 'LIGHT', 'WARE'] }] },
    { id: 'e2', groups: [{ title: 'HOMOPHONES OF NUMBERS', words: ['WON', 'TOO', 'FORE', 'ATE'] }, { title: 'THINGS WITH A "SOLE"', words: ['SHOE', 'FISH', 'SURVIVOR', 'PROPRIETOR'] }, { title: 'CHESS MOVES & TERMS', words: ['CASTLE', 'FORK', 'PIN', 'GAMBIT'] }, { title: 'WORDS AFTER "BLACK"', words: ['SMITH', 'BERRY', 'MAIL', 'OUT'] }] },
    { id: 'e3', groups: [{ title: 'THINGS YOU CAN "STRIKE"', words: ['MATCH', 'POSE', 'DEAL', 'CHORD'] }, { title: 'SILENT FIRST LETTER', words: ['GNOME', 'PSALM', 'WRIGHT', 'KNEEL'] }, { title: 'ANAGRAMS OF "POST"', words: ['STOP', 'SPOT', 'POTS', 'OPTS'] }, { title: 'PARTS OF A RIVER', words: ['BANK', 'MOUTH', 'DELTA', 'SOURCE'] }] },
    { id: 'e4', groups: [{ title: 'THINGS WITH A "CROWN"', words: ['MONARCH', 'TOOTH', 'TREE', 'HAT'] }, { title: 'WORDS BEFORE "STONE"', words: ['MILE', 'KEY', 'LIME', 'CORNER'] }, { title: 'TYPOGRAPHY TERMS', words: ['SERIF', 'KERNING', 'GLYPH', 'LIGATURE'] }, { title: 'THINGS THAT CAN BE "BROKEN"', words: ['RECORD', 'PROMISE', 'NEWS', 'EVEN'] }] },
  ],
}
const getDailyConnPuzzle = (lvl) => (CONNECTIONS_BANKS[lvl] || CONNECTIONS_BANKS.medium)[Math.abs(Math.floor((Date.now() - 1767225600000) / 86400000)) % 4]
const getNextUnseenConn = (lvl, ex) => {
  const pool = CONNECTIONS_BANKS[lvl] || CONNECTIONS_BANKS.medium
  let used = []; try { used = JSON.parse(localStorage.getItem('wf-conn-used'))?.[lvl] || [] } catch {}
  let avail = pool.filter((p) => !used.includes(p.id) && p.id !== ex)
  if (!avail.length) { used = []; avail = pool.filter((p) => p.id !== ex) }
  const picked = avail[Math.floor(Math.random() * avail.length)] || pool[0]
  try { const all = JSON.parse(localStorage.getItem('wf-conn-used')) || {}; localStorage.setItem('wf-conn-used', JSON.stringify({ ...all, [lvl]: [...used, picked.id] })) } catch {}
  return picked
}

function WordConnectionsGame({ soundOn, soundPreset }) {
  const [level, setLevel] = useState('amateur'), [mode, setMode] = useState('daily'), [puzzle, setPuzzle] = useState(() => getDailyConnPuzzle('amateur'))
  const [solved, setSolved] = useState([]), [selected, setSelected] = useState([]), [mistakes, setMistakes] = useState(0)
  const [boardWords, setBoardWords] = useState(() => shuffleArr(getDailyConnPuzzle('amateur').groups.flatMap((g) => g.words)))
  const [toast, setToast] = useState('')
  const [stats, setStats] = useState(() => { try { return JSON.parse(localStorage.getItem('wf-conn-stats')) || { played: 0, won: 0, streak: 0 } } catch { return { played: 0, won: 0, streak: 0 } } })
  const [copiedConn, setCopiedConn] = useState(false)

  // Auto-save Daily Connections progress so refreshes don't wipe solved groups
  useEffect(() => {
    if (mode !== 'daily') return
    localStorage.setItem(
      `wf-conn-daily-${level}`,
      JSON.stringify({ id: puzzle.id, solved, mistakes })
    )
  }, [mode, level, puzzle.id, solved, mistakes])

  const shareConnections = () => {
    const colors = ['🟩', '🟨', '🟦', '🟥']
    const grid = solved.map((g) => colors[g.tierIdx % 4].repeat(4)).join('\n')
    const header = `Wordflow Connections (${mode === 'daily' ? 'Daily' : 'Unlimited'} · ${level}) — ${mistakes}/4 mistakes`
    const text = `${header}\n${grid}\nhttps://www.getwordflow.com/word-connections`
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedConn(true)
      setTimeout(() => setCopiedConn(false), 2000)
    })
  }

  const isWon = solved.length === 4, isLost = mistakes >= 4 && !isWon, isGameOver = isWon || isLost
  const showToast = (m) => { setToast(m); setTimeout(() => setToast(''), 2000) }
  const initPuzzle = (np) => { setPuzzle(np); setSolved([]); setSelected([]); setMistakes(0); setBoardWords(shuffleArr(np.groups.flatMap((g) => g.words))) }
  const switchLevel = (l) => { playSfx(soundOn, 'tap'); setLevel(l); initPuzzle(mode === 'daily' ? getDailyConnPuzzle(l) : getNextUnseenConn(l, puzzle.id)) }
  const switchMode = (m) => { playSfx(soundOn, 'tap'); setMode(m); initPuzzle(m === 'daily' ? getDailyConnPuzzle(level) : getNextUnseenConn(level, puzzle.id)) }
  const startNextPuzzle = () => { playSfx(soundOn, 'tap'); setMode('unlimited'); initPuzzle(getNextUnseenConn(level, puzzle.id)) }

  const toggleWord = (w) => { if (!isGameOver) { playKeySound(soundOn, soundPreset); setSelected((p) => (p.includes(w) ? p.filter((x) => x !== w) : p.length < 4 ? [...p, w] : p)) } }
  const submitGroup = () => {
    if (selected.length !== 4 || isGameOver) return
    const rem = puzzle.groups.filter((g) => !solved.some((s) => s.title === g.title)), matched = rem.find((g) => g.words.every((w) => selected.includes(w)))
    if (matched) {
      const nextSolved = [...solved, { ...matched, tierIdx: puzzle.groups.findIndex((g) => g.title === matched.title) }]
      setSolved(nextSolved); setBoardWords((p) => p.filter((w) => !matched.words.includes(w))); setSelected([])
      if (nextSolved.length === 4) { playSfx(soundOn, 'win'); const s = { played: stats.played + 1, won: stats.won + 1, streak: stats.streak + 1 }; setStats(s); localStorage.setItem('wf-conn-stats', JSON.stringify(s)) }
      else playSfx(soundOn, 'match')
    } else {
      playSfx(soundOn, 'error')
      const oneAway = rem.some((g) => g.words.filter((w) => selected.includes(w)).length === 3), nextM = mistakes + 1
      setMistakes(nextM)
      if (nextM >= 4) {
        setSolved([...solved, ...rem.map((g) => ({ ...g, tierIdx: puzzle.groups.findIndex((x) => x.title === g.title) }))]); setBoardWords([]); setSelected([])
        const s = { played: stats.played + 1, won: stats.won, streak: 0 }; setStats(s); localStorage.setItem('wf-conn-stats', JSON.stringify(s))
      } else showToast(oneAway ? 'One away!' : 'Not quite a group')
    }
  }

  return (
    <div className="panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '24px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: '10px', borderBottom: '1px solid var(--line)', paddingBottom: '14px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
          <button className={`filter-chip ${mode === 'daily' ? 'selected' : ''}`} onClick={() => switchMode('daily')}>Daily</button>
          <button className={`filter-chip ${mode === 'unlimited' ? 'selected' : ''}`} onClick={() => switchMode('unlimited')}>Unlimited</button>
          <span style={{ color: 'var(--line)', margin: '0 2px' }}>|</span>
          {[['amateur', 'Amateur'], ['medium', 'Medium'], ['expert', 'Expert']].map(([id, lbl]) => <button key={id} className={`filter-chip ${level === id ? 'selected' : ''}`} onClick={() => switchLevel(id)}>{lbl}</button>)}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '12px', color: 'var(--muted)' }}>
          <span><Trophy size={13} style={{ verticalAlign: '-2px', color: '#D99B26' }} /> Streak: <strong style={{ color: 'var(--text)' }}>{stats.streak}</strong></span>
          <span>Solved: <strong style={{ color: 'var(--text)' }}>{stats.won}/{stats.played}</strong></span>
        </div>
      </div>

      <div style={{ minHeight: '24px', display: 'flex', alignItems: 'center' }}>{toast ? <span style={{ background: 'var(--text)', color: 'var(--surface-solid)', padding: '4px 12px', borderRadius: '99px', fontSize: '12px', fontWeight: '600' }}>{toast}</span> : <span style={{ fontSize: '12px', color: 'var(--muted)' }}>Create four groups of four connected words</span>}</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', maxWidth: '540px' }}>
        {solved.map((g) => { const pal = CONN_TIERS[g.tierIdx % 4]; return <div key={g.title} style={{ background: pal.bg, color: pal.text, borderRadius: '10px', padding: '12px 16px', textAlign: 'center' }}><div style={{ fontSize: '12px', fontWeight: '800', letterSpacing: '0.8px' }}>{g.title}</div><div style={{ fontSize: '12px', opacity: 0.92, marginTop: '2px', fontWeight: '600' }}>{g.words.join(' · ')}</div></div> })}
        {boardWords.length > 0 && <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>{boardWords.map((w) => { const sel = selected.includes(w); return <button key={w} type="button" onClick={() => toggleWord(w)} style={{ height: '56px', borderRadius: '10px', border: '1.5px solid', borderColor: sel ? 'var(--accent)' : 'var(--line)', background: sel ? 'var(--accent)' : 'var(--surface-solid)', color: sel ? '#FFF' : 'var(--text)', fontSize: '12px', fontWeight: '700', cursor: 'pointer', padding: '0 4px' }}>{w}</button> })}</div>}
      </div>

      {!isGameOver ? (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--muted)' }}>
            <span>Mistakes remaining:</span>
            <div style={{ display: 'flex', gap: '5px' }}>{[0, 1, 2, 3].map((i) => <span key={i} style={{ width: '10px', height: '10px', borderRadius: '50%', background: i < 4 - mistakes ? '#4E9F7A' : 'var(--line)' }} />)}</div>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button className="button" onClick={() => { playSfx(soundOn, 'tap'); setBoardWords((p) => shuffleArr(p)) }}>Shuffle</button>
            <button className="button" onClick={() => { playSfx(soundOn, 'tap'); setSelected([]) }} disabled={!selected.length}>Deselect All</button>
            <button className="button primary" onClick={submitGroup} disabled={selected.length !== 4}>Submit Group</button>
          </div>
        </>
      ) : (
        <div style={{ width: '100%', maxWidth: '420px', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface-2)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <strong style={{ fontSize: '15px', color: isWon ? '#4E9F7A' : 'var(--text)' }}>{isWon ? 'All 4 connections found!' : 'Out of attempts — all categories revealed above'}</strong>
          <p style={{ margin: 0, fontSize: '12px', color: 'var(--muted)' }}>Solved with <strong style={{ color: 'var(--text)' }}>{mistakes} of 4</strong> mistakes on <strong style={{ color: 'var(--text)', textTransform: 'capitalize' }}>{level}</strong> difficulty.</p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '6px' }}>
            <button className="button" onClick={shareConnections}>{copiedConn ? 'Copied!' : 'Share Result'}</button>
            <button className="button primary" onClick={startNextPuzzle}><Sparkles size={14} /> Try Next Puzzle</button>
          </div>

        </div>
      )}
    </div>
  )
}

// ==========================================
// GAME 3: MINI SUDOKU
// ==========================================
const SUDOKU_SEEDS = {
  6: [[1,2,3,4,5,6, 4,5,6,1,2,3, 2,3,1,6,4,5, 5,6,4,3,1,2, 3,1,2,5,6,4, 6,4,5,2,3,1], [1,4,2,5,3,6, 3,5,6,1,4,2, 2,6,1,4,5,3, 4,3,5,2,6,1, 5,1,3,6,2,4, 6,2,4,3,1,5]],
  9: [[5,3,4,6,7,8,9,1,2, 6,7,2,1,9,5,3,4,8, 1,9,8,3,4,2,5,6,7, 8,5,9,7,6,1,4,2,3, 4,2,6,8,5,3,7,9,1, 7,1,3,9,2,4,8,5,6, 9,6,1,5,3,7,2,8,4, 2,8,7,4,1,9,6,3,5, 3,4,5,2,8,6,1,7,9], [8,2,7,1,5,4,3,9,6, 9,6,5,3,2,7,1,4,8, 3,4,1,6,8,9,7,5,2, 5,9,3,4,6,8,2,7,1, 4,7,2,5,1,3,6,8,9, 6,1,8,9,7,2,4,3,5, 7,8,6,2,3,5,9,1,4, 1,5,4,7,9,6,8,2,3, 2,3,9,8,4,1,5,6,7]],
}
function generateSudoku(size, level) {
  const seed = SUDOKU_SEEDS[size][Math.floor(Math.random() * 2)], map = shuffleArr(Array.from({ length: size }, (_, i) => i + 1)), solved = seed.map((v) => map[v - 1])
  const ratio = size === 6 ? (level === 'amateur' ? 0.38 : level === 'medium' ? 0.5 : 0.62) : (level === 'amateur' ? 0.42 : level === 'medium' ? 0.55 : 0.66)
  const holes = shuffleArr(Array.from({ length: size * size }, (_, i) => i)).slice(0, Math.round(size * size * ratio))
  return { solved, puzzle: solved.map((v, i) => (holes.includes(i) ? 0 : v)) }
}

function MiniSudokuGame({ soundOn, soundPreset }) {
  const [size, setSize] = useState(6), [level, setLevel] = useState('amateur'), [selectedIdx, setSelectedIdx] = useState(null), [noteMode, setNoteMode] = useState(false)
  const [boardData, setBoardData] = useState(() => { try { const s = JSON.parse(localStorage.getItem('wf-sudoku-save')); if (s?.puzzle?.length) return s } catch {} const g = generateSudoku(6, 'amateur'); return { size: 6, level: 'amateur', ...g, user: [...g.puzzle], notes: {}, mistakes: 0, seconds: 0 } })
  const [stats, setStats] = useState(() => { try { return JSON.parse(localStorage.getItem('wf-sudoku-stats')) || { solved: 0 } } catch { return { solved: 0 } } })

  const activeSize = boardData.size, isWon = boardData.user.every((v, i) => v === boardData.solved[i])
  useEffect(() => { localStorage.setItem('wf-sudoku-save', JSON.stringify(boardData)) }, [boardData])
  useEffect(() => { if (!isWon) { const id = setInterval(() => setBoardData((p) => ({ ...p, seconds: p.seconds + 1 })), 1000); return () => clearInterval(id) } }, [isWon])

  const startNewGame = (ns = size, nl = level) => { playSfx(soundOn, 'tap'); setSize(ns); setLevel(nl); setSelectedIdx(null); const g = generateSudoku(ns, nl); setBoardData({ size: ns, level: nl, ...g, user: [...g.puzzle], notes: {}, mistakes: 0, seconds: 0 }) }

  const handleInput = useCallback((num) => {
    playKeySound(soundOn, soundPreset)
    if (selectedIdx === null || isWon || boardData.puzzle[selectedIdx] !== 0) return
    if (num === 0) { setBoardData((p) => { const u = [...p.user]; u[selectedIdx] = 0; const n = { ...p.notes }; delete n[selectedIdx]; return { ...p, user: u, notes: n } }); return }
    if (noteMode) { setBoardData((p) => { const c = p.notes[selectedIdx] || []; return { ...p, notes: { ...p.notes, [selectedIdx]: c.includes(num) ? c.filter((x) => x !== num) : [...c, num].sort() } } }); return }
    const wrong = num !== boardData.solved[selectedIdx]
    if (wrong) playSfx(soundOn, 'error')
    setBoardData((p) => {
      const u = [...p.user]; u[selectedIdx] = num; const n = { ...p.notes }; delete n[selectedIdx]
      if (u.every((v, i) => v === p.solved[i])) { playSfx(soundOn, 'win'); const s = { solved: stats.solved + 1 }; setStats(s); localStorage.setItem('wf-sudoku-stats', JSON.stringify(s)) }
      return { ...p, user: u, notes: n, mistakes: p.mistakes + (wrong ? 1 : 0) }
    })
  }, [selectedIdx, isWon, boardData.puzzle, boardData.solved, noteMode, soundOn, soundPreset, stats.solved])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName) || !isGameRoute()) return
      if (e.key >= '1' && e.key <= String(activeSize)) { e.preventDefault(); handleInput(Number(e.key)) }
      else if (['Backspace', 'Delete', '0'].includes(e.key)) { e.preventDefault(); handleInput(0) }
      else if (selectedIdx !== null && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault(); playKeySound(soundOn, soundPreset)
        const r = Math.floor(selectedIdx / activeSize), c = selectedIdx % activeSize
        setSelectedIdx((e.key === 'ArrowUp' ? (r + activeSize - 1) % activeSize : e.key === 'ArrowDown' ? (r + 1) % activeSize : r) * activeSize + (e.key === 'ArrowLeft' ? (c + activeSize - 1) % activeSize : e.key === 'ArrowRight' ? (c + 1) % activeSize : c))
      }
    }
    window.addEventListener('keydown', onKeyDown); return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeSize, handleInput, selectedIdx, soundOn, soundPreset])

  const boxRows = activeSize === 6 ? 2 : 3, boxCols = 3, selVal = selectedIdx !== null ? boardData.user[selectedIdx] : 0, selR = selectedIdx !== null ? Math.floor(selectedIdx / activeSize) : -1, selC = selectedIdx !== null ? selectedIdx % activeSize : -1
  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, cellPx = activeSize === 6 ? 48 : 38

  return (
    <div className="panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '24px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: '10px', borderBottom: '1px solid var(--line)', paddingBottom: '14px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
          {[[6, '6×6 Commute'], [9, '9×9 Classic']].map(([s, lbl]) => <button key={s} className={`filter-chip ${activeSize === s ? 'selected' : ''}`} onClick={() => startNewGame(s, level)}>{lbl}</button>)}
          <span style={{ color: 'var(--line)', margin: '0 2px' }}>|</span>
          {[['amateur', 'Amateur'], ['medium', 'Medium'], ['expert', 'Expert']].map(([id, lbl]) => <button key={id} className={`filter-chip ${boardData.level === id ? 'selected' : ''}`} onClick={() => startNewGame(activeSize, id)}>{lbl}</button>)}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '12px', color: 'var(--muted)' }}>
          <span>Mistakes: <strong style={{ color: boardData.mistakes ? '#C96A5B' : 'var(--text)' }}>{boardData.mistakes}</strong></span>
          <span>Time: <strong style={{ color: 'var(--text)' }}>{fmt(boardData.seconds)}</strong></span>
          <span>Solved: <strong style={{ color: 'var(--text)' }}>{stats.solved}</strong></span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${activeSize}, ${cellPx}px)`, border: '2px solid color-mix(in srgb, var(--text) 72%, transparent)', borderRadius: '10px', overflow: 'hidden', background: 'color-mix(in srgb, var(--text) 9%, var(--surface-2))', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', boxShadow: 'inset 0 1px 0 color-mix(in srgb, var(--text) 12%, transparent)' }}>
        {boardData.user.map((val, idx) => {
          const r = Math.floor(idx / activeSize), c = idx % activeSize, isGiven = boardData.puzzle[idx] !== 0, isSel = idx === selectedIdx
          const isPeer = selectedIdx !== null && (r === selR || c === selC || (Math.floor(r / boxRows) === Math.floor(selR / boxRows) && Math.floor(c / boxCols) === Math.floor(selC / boxCols)))
          const isSame = selVal !== 0 && val === selVal, isErr = !isGiven && val !== 0 && val !== boardData.solved[idx], notes = boardData.notes[idx] || []
          const thin = '1px solid color-mix(in srgb, var(--text) 32%, transparent)', thick = '2px solid color-mix(in srgb, var(--text) 72%, transparent)'
          const bg = isSel ? 'var(--accent)' : isSame ? 'rgba(78, 159, 122, 0.28)' : isPeer ? 'color-mix(in srgb, var(--text) 10%, transparent)' : 'transparent'
          return <button key={idx} type="button" onClick={() => { playSfx(soundOn, 'tap'); setSelectedIdx(idx) }} style={{ width: `${cellPx}px`, height: `${cellPx}px`, padding: 0, border: 'none', borderRight: (c + 1) % boxCols === 0 && c < activeSize - 1 ? thick : thin, borderBottom: (r + 1) % boxRows === 0 && r < activeSize - 1 ? thick : thin, background: bg, color: isSel ? '#FFF' : isErr ? '#C96A5B' : isGiven ? 'var(--text)' : '#4E9F7A', fontSize: activeSize === 6 ? '18px' : '15px', fontWeight: isGiven ? '800' : '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{val !== 0 ? val : notes.length > 0 ? <span style={{ fontSize: '9px', lineHeight: '1.1', color: isSel ? '#FFF' : 'var(--muted)', padding: '2px', textAlign: 'center' }}>{notes.join(' ')}</span> : ''}</button>
        })}
      </div>

      {isWon ? (
        <div style={{ width: '100%', maxWidth: '420px', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface-2)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <strong style={{ fontSize: '15px', color: '#4E9F7A' }}>Grid Complete!</strong>
          <p style={{ margin: 0, fontSize: '12px', color: 'var(--muted)' }}>Solved <strong style={{ color: 'var(--text)' }}>{activeSize}×{activeSize} ({boardData.level})</strong> in <strong style={{ color: 'var(--text)' }}>{fmt(boardData.seconds)}</strong> with {boardData.mistakes} mistakes.</p>
          <button className="button primary" onClick={() => startNewGame(activeSize, boardData.level)} style={{ marginTop: '6px' }}><Sparkles size={14} /> Next Grid</button>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center' }}>{Array.from({ length: activeSize }, (_, i) => i + 1).map((n) => <button key={n} type="button" onClick={() => handleInput(n)} style={{ width: '38px', height: '40px', borderRadius: '8px', border: '1px solid var(--line)', background: 'var(--surface-2)', color: 'var(--text)', fontSize: '15px', fontWeight: '700', cursor: 'pointer' }}>{n}</button>)}</div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button className={`button ${noteMode ? 'primary' : ''}`} onClick={() => { playSfx(soundOn, 'tap'); setNoteMode((p) => !p) }} style={{ fontSize: '11px' }}>Notes: {noteMode ? 'ON' : 'OFF'}</button>
            <button className="button" onClick={() => handleInput(0)} style={{ fontSize: '11px' }}>Erase</button>
            <button className="button" onClick={() => startNewGame(activeSize, boardData.level)} style={{ fontSize: '11px' }}><RotateCcw size={12} /> New Grid</button>
          </div>
        </>
      )}
    </div>
  )
}

// ==========================================
// GAME 4: ZEN 2048
// ==========================================
const TILE_PALETTE = { 2: { bg: 'color-mix(in srgb, var(--text) 7%, var(--surface-solid))', fg: 'var(--text)' }, 4: { bg: 'color-mix(in srgb, var(--text) 13%, var(--surface-solid))', fg: 'var(--text)' }, 8: { bg: '#D4A373', fg: '#181615' }, 16: { bg: '#C98A5B', fg: '#FFF' }, 32: { bg: '#C96A5B', fg: '#FFF' }, 64: { bg: '#B85445', fg: '#FFF' }, 128: { bg: '#D99B26', fg: '#181615' }, 256: { bg: '#C98A1E', fg: '#FFF' }, 512: { bg: '#6B9E78', fg: '#FFF' }, 1024: { bg: '#4E9F7A', fg: '#FFF' }, 2048: { bg: '#388261', fg: '#FFF' } }
const spawnTile = (g) => { const e = g.map((v, i) => (v === 0 ? i : -1)).filter((i) => i !== -1); if (!e.length) return g; const n = [...g]; n[e[Math.floor(Math.random() * e.length)]] = Math.random() < 0.9 ? 2 : 4; return n }
const init2048Grid = () => spawnTile(spawnTile(Array(16).fill(0)))
function slideLine(line) {
  const nums = line.filter((v) => v !== 0), merged = []; let gained = 0
  for (let i = 0; i < nums.length; i++) { if (nums[i] === nums[i + 1]) { const v = nums[i] * 2; merged.push(v); gained += v; i++ } else merged.push(nums[i]) }
  while (merged.length < 4) merged.push(0); return { line: merged, gained }
}
function move2048(grid, dir) {
  let next = [...grid], gained = 0
  for (let i = 0; i < 4; i++) {
    const idxs = [0, 1, 2, 3].map((j) => (dir === 'LEFT' ? i * 4 + j : dir === 'RIGHT' ? i * 4 + (3 - j) : dir === 'UP' ? j * 4 + i : (3 - j) * 4 + i))
    const res = slideLine(idxs.map((k) => grid[k])); gained += res.gained; idxs.forEach((k, j) => { next[k] = res.line[j] })
  }
  const changed = next.some((v, i) => v !== grid[i]); return { grid: changed ? spawnTile(next) : grid, gained, changed }
}
const canMove2048 = (g) => g.includes(0) || g.some((v, i) => (i % 4 < 3 && v === g[i + 1]) || (i < 12 && v === g[i + 4]))

function Zen2048Game({ soundOn, soundPreset }) {
  const [state, setState] = useState(() => { try { const s = JSON.parse(localStorage.getItem('wf-2048-save')); if (s?.grid?.length === 16) return s } catch {} return { grid: init2048Grid(), score: 0, prevGrid: null, prevScore: 0, wonAck: false } })
  const [best, setBest] = useState(() => Number(localStorage.getItem('wf-2048-best') || 0)), touchRef = React.useRef(null)
  const has2048 = state.grid.includes(2048), isOver = !canMove2048(state.grid)
  useEffect(() => { localStorage.setItem('wf-2048-save', JSON.stringify(state)) }, [state])

  const triggerMove = useCallback((dir) => {
    if (isOver || (has2048 && !state.wonAck)) return
    const res = move2048(state.grid, dir); if (!res.changed) return
    res.gained > 0 ? playSfx(soundOn, 'merge') : playKeySound(soundOn, soundPreset)
    const ns = state.score + res.gained; if (ns > best) { setBest(ns); localStorage.setItem('wf-2048-best', String(ns)) }
    setState((p) => ({ ...p, prevGrid: p.grid, prevScore: p.score, grid: res.grid, score: ns }))
  }, [best, has2048, isOver, soundOn, soundPreset, state.grid, state.score, state.wonAck])

  useEffect(() => {
    const map = { ArrowUp: 'UP', w: 'UP', W: 'UP', ArrowDown: 'DOWN', s: 'DOWN', S: 'DOWN', ArrowLeft: 'LEFT', a: 'LEFT', A: 'LEFT', ArrowRight: 'RIGHT', d: 'RIGHT', D: 'RIGHT' }
    const onKeyDown = (e) => { if (!e.ctrlKey && !e.metaKey && !e.altKey && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName) && isGameRoute() && map[e.key]) { e.preventDefault(); triggerMove(map[e.key]) } }
    window.addEventListener('keydown', onKeyDown); return () => window.removeEventListener('keydown', onKeyDown)
  }, [triggerMove])

  const resetGame = () => { playSfx(soundOn, 'tap'); setState({ grid: init2048Grid(), score: 0, prevGrid: null, prevScore: 0, wonAck: false }) }
  const undoMove = () => { if (state.prevGrid) { playSfx(soundOn, 'tap'); setState((p) => ({ ...p, grid: p.prevGrid, score: p.prevScore, prevGrid: null })) } }

  return (
    <div className="panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '24px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: '10px', borderBottom: '1px solid var(--line)', paddingBottom: '14px' }}>
        <div style={{ display: 'flex', gap: '14px', fontSize: '12px', color: 'var(--muted)' }}>
          <span>Score: <strong style={{ color: 'var(--text)', fontSize: '14px' }}>{state.score}</strong></span>
          <span><Trophy size={13} style={{ verticalAlign: '-2px', color: '#D99B26' }} /> Best: <strong style={{ color: 'var(--text)', fontSize: '14px' }}>{best}</strong></span>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="button" onClick={undoMove} disabled={!state.prevGrid} style={{ fontSize: '11px', padding: '6px 10px' }}>Undo</button>
          <button className="button" onClick={resetGame} style={{ fontSize: '11px', padding: '6px 10px' }}><RotateCcw size={12} /> New Game</button>
        </div>
      </div>

      <span style={{ fontSize: '12px', color: 'var(--muted)' }}>Use <strong>Arrow keys</strong>, <strong>WASD</strong>, or <strong>swipe</strong> to merge matching tiles</span>

      <div onTouchStart={(e) => { touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }} onTouchEnd={(e) => { if (!touchRef.current) return; const dx = e.changedTouches[0].clientX - touchRef.current.x, dy = e.changedTouches[0].clientY - touchRef.current.y; if (Math.max(Math.abs(dx), Math.abs(dy)) > 28) triggerMove(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'RIGHT' : 'LEFT') : (dy > 0 ? 'DOWN' : 'UP')); touchRef.current = null }} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 68px)', gap: '8px', padding: '10px', borderRadius: '14px', border: '1.5px solid color-mix(in srgb, var(--text) 28%, transparent)', background: 'color-mix(in srgb, var(--text) 8%, var(--surface-2))', backdropFilter: 'blur(12px)', userSelect: 'none', touchAction: 'none' }}>
        {state.grid.map((val, i) => {
          const pal = TILE_PALETTE[val] || (val > 2048 ? { bg: '#2C6B4F', fg: '#FFF' } : { bg: 'color-mix(in srgb, var(--text) 4%, transparent)', fg: 'transparent' })
          return <div key={i} style={{ width: '68px', height: '68px', borderRadius: '10px', background: pal.bg, color: pal.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: val >= 1024 ? '18px' : val >= 128 ? '21px' : '24px', fontWeight: '800', transition: 'background 0.14s ease', border: val === 0 ? '1px solid color-mix(in srgb, var(--text) 10%, transparent)' : 'none' }}>{val || ''}</div>
        })}
      </div>

      {(isOver || (has2048 && !state.wonAck)) && (
        <div style={{ width: '100%', maxWidth: '400px', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface-2)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <strong style={{ fontSize: '15px', color: has2048 ? '#4E9F7A' : 'var(--text)' }}>{has2048 && !state.wonAck ? 'You reached 2048!' : 'No more moves!'}</strong>
          <p style={{ margin: 0, fontSize: '12px', color: 'var(--muted)' }}>Final score: <strong style={{ color: 'var(--text)' }}>{state.score}</strong> · Highest tile: <strong style={{ color: 'var(--accent)' }}>{Math.max(...state.grid)}</strong></p>
          <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
            {has2048 && !state.wonAck && <button className="button" onClick={() => setState((p) => ({ ...p, wonAck: true }))}>Keep Going</button>}
            <button className="button primary" onClick={resetGame}><Sparkles size={14} /> Try Again</button>
          </div>
        </div>
      )}
    </div>
  )
}

// ==========================================
// GAME 5: COGNITIVE REFLEX
// ==========================================
function CognitiveReflexGame({ soundOn, soundPreset }) {
  const [mode, setMode] = useState('reaction'), [bestMs, setBestMs] = useState(() => Number(localStorage.getItem('wf-reflex-best-ms') || 0)), [bestSeq, setBestSeq] = useState(() => Number(localStorage.getItem('wf-reflex-best-seq') || 0))
  const [phase, setPhase] = useState('idle'), [lastMs, setLastMs] = useState(null), [attempts, setAttempts] = useState([]), startRef = React.useRef(0), timerRef = React.useRef(null)
  const [seq, setSeq] = useState([]), [userSeq, setUserSeq] = useState([]), [activePad, setActivePad] = useState(null), [memPhase, setMemPhase] = useState('idle')

  useEffect(() => () => clearTimeout(timerRef.current), [])
  const startReaction = () => { clearTimeout(timerRef.current); playSfx(soundOn, 'tap'); setPhase('waiting'); timerRef.current = setTimeout(() => { startRef.current = performance.now(); setPhase('ready'); playSfx(soundOn, 'go') }, 1200 + Math.random() * 2400) }
  const handlePadClick = () => {
    if (['idle', 'result', 'early'].includes(phase)) return startReaction()
    if (phase === 'waiting') { clearTimeout(timerRef.current); playSfx(soundOn, 'error'); setPhase('early'); return }
    if (phase === 'ready') {
      const ms = Math.max(1, Math.round(performance.now() - startRef.current)); playKeySound(soundOn, soundPreset); setLastMs(ms); setPhase('result'); setAttempts((p) => (p.length >= 5 ? [ms] : [...p, ms]))
      if (!bestMs || ms < bestMs) { setBestMs(ms); localStorage.setItem('wf-reflex-best-ms', String(ms)) }
    }
  }
  useEffect(() => {
    const onKey = (e) => { if (mode === 'reaction' && e.code === 'Space' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName) && isGameRoute()) { e.preventDefault(); handlePadClick() } }
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  })

  const playSequence = (ns) => { setMemPhase('showing'); setUserSeq([]); ns.forEach((pad, i) => { setTimeout(() => { setActivePad(pad); playSfx(soundOn, 'tap') }, i * 580 + 200); setTimeout(() => setActivePad(null), i * 580 + 480) }); setTimeout(() => setMemPhase('input'), ns.length * 580 + 250) }
  const startMemory = () => { const f = [Math.floor(Math.random() * 9)]; setSeq(f); playSequence(f) }
  const handleTilePress = (idx) => {
    if (memPhase !== 'input') return
    setActivePad(idx); setTimeout(() => setActivePad(null), 180)
    const nu = [...userSeq, idx]
    if (nu[nu.length - 1] !== seq[nu.length - 1]) { playSfx(soundOn, 'error'); setMemPhase('over'); return }
    playKeySound(soundOn, soundPreset)
    if (nu.length === seq.length) {
      playSfx(soundOn, 'match'); if (seq.length > bestSeq) { setBestSeq(seq.length); localStorage.setItem('wf-reflex-best-seq', String(seq.length)) }
      const ns = [...seq, Math.floor(Math.random() * 9)]; setSeq(ns); setTimeout(() => playSequence(ns), 500)
    } else setUserSeq(nu)
  }

  const avgMs = attempts.length ? Math.round(attempts.reduce((a, b) => a + b, 0) / attempts.length) : null
  const padBg = phase === 'ready' ? '#4E9F7A' : phase === 'waiting' ? '#D99B26' : phase === 'early' ? '#C96A5B' : 'color-mix(in srgb, var(--text) 8%, var(--surface-2))'
  const padFg = phase === 'ready' || phase === 'early' ? '#FFF' : phase === 'waiting' ? '#181615' : 'var(--text)'

  return (
    <div className="panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '24px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: '10px', borderBottom: '1px solid var(--line)', paddingBottom: '14px' }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button className={`filter-chip ${mode === 'reaction' ? 'selected' : ''}`} onClick={() => { playSfx(soundOn, 'tap'); setMode('reaction') }}>Reaction Speed (ms)</button>
          <button className={`filter-chip ${mode === 'memory' ? 'selected' : ''}`} onClick={() => { playSfx(soundOn, 'tap'); setMode('memory') }}>Sequence Memory</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '12px', color: 'var(--muted)' }}>
          {mode === 'reaction' ? <><span><Trophy size={13} style={{ verticalAlign: '-2px', color: '#D99B26' }} /> Best: <strong style={{ color: 'var(--text)' }}>{bestMs ? `${bestMs} ms` : '—'}</strong></span>{avgMs && <span>Avg ({attempts.length}/5): <strong style={{ color: 'var(--text)' }}>{avgMs} ms</strong></span>}</> : <><span><Trophy size={13} style={{ verticalAlign: '-2px', color: '#D99B26' }} /> Best Level: <strong style={{ color: 'var(--text)' }}>{bestSeq || '—'}</strong></span><span>Current: <strong style={{ color: 'var(--text)' }}>{seq.length || 0}</strong></span></>}
        </div>
      </div>

      {mode === 'reaction' ? (
        <>
          <button type="button" onClick={handlePadClick} style={{ width: '100%', maxWidth: '480px', height: '240px', borderRadius: '14px', border: '1.5px solid color-mix(in srgb, var(--text) 25%, transparent)', background: padBg, color: padFg, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'background 0.12s ease', backdropFilter: 'blur(10px)' }}>
            <strong style={{ fontSize: '26px' }}>{phase === 'idle' ? 'Click or Press Space to Start' : phase === 'waiting' ? 'Wait for Sage Green...' : phase === 'ready' ? 'CLICK NOW!' : phase === 'early' ? 'Too Early!' : `${lastMs} ms`}</strong>
            <span style={{ fontSize: '13px', opacity: 0.85 }}>{phase === 'idle' ? 'Measure your visual reaction speed in milliseconds' : phase === 'waiting' ? 'Hold steady until the color shifts' : phase === 'ready' ? 'Tap or hit Space immediately' : phase === 'early' ? 'Click to retry this round' : 'Click or press Space for next round'}</span>
          </button>
          {attempts.length > 0 && <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>{attempts.map((ms, i) => <span key={i} style={{ padding: '4px 10px', borderRadius: '8px', background: 'var(--surface-2)', border: '1px solid var(--line)', fontSize: '12px', color: 'var(--text)' }}>#{i + 1}: <strong>{ms} ms</strong></span>)}<button className="button" onClick={() => { setAttempts([]); setPhase('idle') }} style={{ fontSize: '11px', padding: '4px 10px' }}><RotateCcw size={12} /> Reset</button></div>}
        </>
      ) : (
        <>
          <span style={{ fontSize: '12px', color: 'var(--muted)' }}>{memPhase === 'idle' ? 'Watch the tiles light up, then repeat the sequence' : memPhase === 'showing' ? 'Watch carefully...' : memPhase === 'input' ? `Repeat sequence (${userSeq.length}/${seq.length})` : `Missed on Level ${seq.length}!`}</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 82px)', gap: '10px', padding: '12px', borderRadius: '14px', border: '1.5px solid color-mix(in srgb, var(--text) 28%, transparent)', background: 'color-mix(in srgb, var(--text) 8%, var(--surface-2))', backdropFilter: 'blur(12px)' }}>
            {Array.from({ length: 9 }).map((_, idx) => { const lit = activePad === idx; return <button key={idx} type="button" onClick={() => handleTilePress(idx)} disabled={memPhase !== 'input'} style={{ width: '82px', height: '82px', borderRadius: '12px', border: '1.5px solid', borderColor: lit ? '#4E9F7A' : 'color-mix(in srgb, var(--text) 22%, transparent)', background: lit ? '#4E9F7A' : 'color-mix(in srgb, var(--text) 6%, var(--surface-solid))', cursor: memPhase === 'input' ? 'pointer' : 'default', transition: 'all 0.14s ease', transform: lit ? 'scale(0.96)' : 'scale(1)' }} /> })}
          </div>
          {(memPhase === 'idle' || memPhase === 'over') && <button className="button primary" onClick={startMemory}><Sparkles size={14} /> {memPhase === 'over' ? 'Try Again' : 'Start Sequence'}</button>}
        </>
      )}
    </div>
  )
}

// ==========================================
// MAIN GAMES CONTROLLER
// ==========================================
export default function Games({ selectedGameId, onSelectGame }) {
  const [soundOn, setSoundOn] = useState(() => localStorage.getItem('wf-games-sound') !== 'off')
  const [soundPreset, setSoundPreset] = useState(() => localStorage.getItem('wf-games-sound-preset') || 'nk_creams')
  const activeGame = GAMES_LIST.find((g) => g.id === selectedGameId)

  const toggleSound = () => {
    const next = !soundOn; setSoundOn(next); localStorage.setItem('wf-games-sound', next ? 'on' : 'off')
    if (next) playKeySound(true, soundPreset)
  }

  const changePreset = (preset) => {
    setSoundPreset(preset); localStorage.setItem('wf-games-sound-preset', preset)
    if (soundOn) playKeySound(true, preset)
  }

  if (activeGame) {
    return (
      <div className="tool-page">
        <button className="back-link" onClick={() => onSelectGame(null)}><ArrowLeft size={16} /> All Games</button>
        <div className="tool-heading" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div className="tool-icon large"><Gamepad2 size={22} /></div>
            <div><div className="eyebrow">{activeGame.badge} · {activeGame.time}</div><h1>{activeGame.name}</h1><p>{activeGame.description}</p></div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            {soundOn && (
              <div style={{ display: 'flex', gap: '4px', padding: '3px', borderRadius: '99px', border: '1px solid var(--line)', background: 'var(--surface-2)' }}>
                {SOUND_PRESETS.map((p) => (
                  <button key={p.id} type="button" onClick={() => changePreset(p.id)} style={{ padding: '4px 9px', borderRadius: '99px', border: 'none', background: soundPreset === p.id ? 'var(--accent)' : 'transparent', color: soundPreset === p.id ? '#FFF' : 'var(--muted)', fontSize: '11px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.15s' }}>
                    {p.label}
                  </button>
                ))}
              </div>
            )}
            <button type="button" className="button" onClick={toggleSound} aria-label={soundOn ? 'Mute game sounds' : 'Unmute game sounds'} style={{ padding: '7px 12px', fontSize: '12px' }}>
              {soundOn ? <><Volume2 size={14} style={{ color: '#4E9F7A' }} /> Sound On</> : <><VolumeX size={14} style={{ color: 'var(--muted)' }} /> Sound Off</>}
            </button>
          </div>
        </div>

        {activeGame.id === 'word-guess' ? <WordGuessGame soundOn={soundOn} soundPreset={soundPreset} /> : activeGame.id === 'word-connections' ? <WordConnectionsGame soundOn={soundOn} soundPreset={soundPreset} /> : activeGame.id === 'mini-sudoku' ? <MiniSudokuGame soundOn={soundOn} soundPreset={soundPreset} /> : activeGame.id === 'zen-2048' ? <Zen2048Game soundOn={soundOn} soundPreset={soundPreset} /> : <CognitiveReflexGame soundOn={soundOn} soundPreset={soundPreset} />}
        
        <section style={{ marginTop: '36px', padding: '28px 32px', background: 'var(--surface-2)', borderRadius: '16px', border: '1px solid var(--line)', lineHeight: '1.8' }}>
          <h2 style={{ fontSize: '20px', color: 'var(--text)', marginBottom: '10px' }}>About {activeGame.name}</h2>
          <p style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '22px' }}>{activeGame.about}</p>

          <h3 style={{ fontSize: '16px', color: 'var(--text)', marginBottom: '10px' }}>How to Play {activeGame.name}</h3>
          <ul style={{ paddingLeft: '20px', marginBottom: '22px', color: 'var(--muted)', fontSize: '13px' }}>
            {activeGame.howToPlay.map((tip, idx) => (
              <li key={idx} style={{ marginBottom: '8px' }}>{tip}</li>
            ))}
          </ul>

          {activeGame.faqs?.length > 0 && (
            <>
              <h3 style={{ fontSize: '16px', color: 'var(--text)', marginBottom: '12px' }}>Frequently Asked Questions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {activeGame.faqs.map((faq, idx) => (
                  <div key={idx} style={{ borderBottom: idx < activeGame.faqs.length - 1 ? '1px solid var(--line)' : 'none', paddingBottom: idx < activeGame.faqs.length - 1 ? '12px' : '0' }}>
                    <strong style={{ display: 'block', fontSize: '13px', color: 'var(--text)', marginBottom: '4px' }}>{faq.q}</strong>
                    <p style={{ fontSize: '12px', color: 'var(--muted)', margin: 0, lineHeight: '1.6' }}>{faq.a}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>

        <AdContainer />
      </div>
    )
  }

  return (
    <div className="dashboard">
      <div className="section-heading">
        <div><div className="eyebrow">BRAIN BREAKS</div><h2>Games</h2><p>Free cognitive games. Your progress auto-saves if you switch tools.</p></div>
        <div className="tool-count"><strong>{String(GAMES_LIST.length).padStart(2, '0')}</strong><span>GAMES AVAILABLE</span></div>
      </div>

      <div className="tool-grid">
        {GAMES_LIST.map((g) => (
          <a key={g.id} href={`/${g.id}`} className="tool-card" onClick={(e) => { e.preventDefault(); onSelectGame(g.id) }}>
            <div className="card-top"><span className="tool-icon"><Gamepad2 size={19} /></span><span className="card-arrow"><ArrowUpRight size={17} /></span></div>
            <span className="card-tag">{g.badge} · {g.time}</span>
            <h3>{g.name}</h3>
            <p>{g.description}</p>
            <span className="card-link">Play now <ArrowUpRight size={14} /></span>
          </a>
        ))}
      </div>

      <AdContainer />
    </div>
  )
}