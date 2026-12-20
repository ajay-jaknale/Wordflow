import React, { useMemo, useState } from 'react'
import { Trash2, Sparkles } from 'lucide-react'

// Each component below is the interface for one new tool. They receive the
// shared UI pieces from App.jsx through `kit`, so the look stays identical.

/* ------------------------------ Remove line breaks ------------------------------ */
function removeLineBreaks(text, { keepParagraphs, replacement }) {
  const rep = replacement === 'space' ? ' ' : replacement === 'comma' ? ', ' : ''
  const normalized = text.replace(/\r\n?/g, '\n')
  const joinLines = (block) => block.split('\n').map(l => l.trim()).filter(Boolean).join(rep)
  if (keepParagraphs) {
    return normalized.split(/\n\s*\n/).map(joinLines).filter(Boolean).join('\n\n')
  }
  return joinLines(normalized)
}

function LineBreaksTool({ kit }) {
  const { TextArea, ActionButton, CopyButton, DownloadDropdown, EmptyState } = kit
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [replacement, setReplacement] = useState('space')
  const [keepParagraphs, setKeepParagraphs] = useState(false)

  return (
    <div className="workspace-grid two-col">
      <section className="panel">
        <TextArea label="Your text" value={input} onChange={setInput} placeholder="Paste text with unwanted line breaks..." rows={13} />
        <div className="inline-actions"><ActionButton onClick={() => { setInput(''); setOutput('') }}><Trash2 size={15} />Clear text</ActionButton></div>
      </section>
      <section className="panel">
        <div className="panel-top"><div><h3>Options</h3><p>Choose what replaces each line break.</p></div></div>
        <label className="field-wrap" style={{ marginBottom: '12px' }}>
          <span className="field-label">Replace line breaks with</span>
          <select value={replacement} onChange={e => setReplacement(e.target.value)}>
            <option value="space">A space</option>
            <option value="comma">A comma and space</option>
            <option value="none">Nothing</option>
          </select>
        </label>
        <div className="option-list compact" style={{ marginBottom: '12px' }}>
          <label className="check-row"><input type="checkbox" checked={keepParagraphs} onChange={e => setKeepParagraphs(e.target.checked)} /><span>Keep paragraph breaks (blank lines)</span></label>
        </div>
        <ActionButton variant="primary" onClick={() => setOutput(removeLineBreaks(input, { keepParagraphs, replacement }))} disabled={!input}><Sparkles size={15} />Remove line breaks</ActionButton>
      </section>
      <section className="panel full-width">
        <div className="panel-top">
          <div><h3>Result</h3><p>{output ? `${output.length.toLocaleString()} characters` : 'Your text will appear here.'}</p></div>
          {output && <div style={{ display: 'flex', gap: '8px' }}><DownloadDropdown content={output} toolId="linebreaks" /><CopyButton value={output} /></div>}
        </div>
        {output ? <pre className="result-text">{output}</pre> : <EmptyState />}
      </section>
    </div>
  )
}

/* ------------------------------ Find and replace ------------------------------ */
function runReplace(text, find, rep, { caseSensitive, useRegex, wholeWord }) {
  if (!find) return { out: text, count: 0, error: '' }
  try {
    let pattern = useRegex ? find : find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    if (wholeWord) pattern = `\\b(?:${pattern})\\b`
    const re = new RegExp(pattern, caseSensitive ? 'g' : 'gi')
    const count = (text.match(re) || []).length
    const out = useRegex ? text.replace(re, rep) : text.replace(re, () => rep)
    return { out, count, error: '' }
  } catch (err) {
    return { out: text, count: 0, error: 'Invalid regular expression. Check the pattern or turn the regex option off.' }
  }
}

function FindReplaceTool({ kit }) {
  const { TextArea, ActionButton, CopyButton, DownloadDropdown, EmptyState } = kit
  const [input, setInput] = useState('')
  const [find, setFind] = useState('')
  const [replaceWith, setReplaceWith] = useState('')
  const [opts, setOpts] = useState({ caseSensitive: false, useRegex: false, wholeWord: false })
  const [output, setOutput] = useState('')
  const [info, setInfo] = useState({ count: null, error: '' })

  const run = () => {
    const res = runReplace(input, find, replaceWith, opts)
    setOutput(res.error ? '' : res.out)
    setInfo({ count: res.error ? null : res.count, error: res.error })
  }

  return (
    <div className="workspace-grid two-col">
      <section className="panel">
        <TextArea label="Your text" value={input} onChange={setInput} placeholder="Paste your text here..." rows={13} />
        <div className="inline-actions"><ActionButton onClick={() => { setInput(''); setOutput(''); setInfo({ count: null, error: '' }) }}><Trash2 size={15} />Clear text</ActionButton></div>
      </section>
      <section className="panel">
        <div className="panel-top"><div><h3>Find and replace</h3><p>Set what to find and what to put instead.</p></div></div>
        <label className="field-wrap" style={{ marginBottom: '12px' }}>
          <span className="field-label">Find</span>
          <input type="text" value={find} onChange={e => setFind(e.target.value)} placeholder="Text or pattern to find" spellCheck="false" />
        </label>
        <label className="field-wrap" style={{ marginBottom: '12px' }}>
          <span className="field-label">Replace with</span>
          <input type="text" value={replaceWith} onChange={e => setReplaceWith(e.target.value)} placeholder="Replacement text (can be empty)" spellCheck="false" />
        </label>
        <div className="option-list compact" style={{ marginBottom: '12px' }}>
          <label className="check-row"><input type="checkbox" checked={opts.caseSensitive} onChange={e => setOpts(o => ({ ...o, caseSensitive: e.target.checked }))} /><span>Case-sensitive</span></label>
          <label className="check-row"><input type="checkbox" checked={opts.wholeWord} onChange={e => setOpts(o => ({ ...o, wholeWord: e.target.checked }))} /><span>Whole word only</span></label>
          <label className="check-row"><input type="checkbox" checked={opts.useRegex} onChange={e => setOpts(o => ({ ...o, useRegex: e.target.checked }))} /><span>Use regular expression</span></label>
        </div>
        <ActionButton variant="primary" onClick={run} disabled={!input || !find}><Sparkles size={15} />Replace all</ActionButton>
        {info.error && <p className="over-text" style={{ marginTop: '10px', fontSize: '11px' }}>{info.error}</p>}
      </section>
      <section className="panel full-width">
        <div className="panel-top">
          <div><h3>Result</h3><p>{info.count !== null ? `${info.count.toLocaleString()} ${info.count === 1 ? 'match' : 'matches'} replaced` : 'Your updated text will appear here.'}</p></div>
          {output && <div style={{ display: 'flex', gap: '8px' }}><DownloadDropdown content={output} toolId="findreplace" /><CopyButton value={output} /></div>}
        </div>
        {output ? <pre className="result-text">{output}</pre> : <EmptyState />}
      </section>
    </div>
  )
}

/* ------------------------------ Sort lines ------------------------------ */
function sortLines(text, { order, ignoreCase, removeEmpty, dedupe, trim }) {
  let lines = text.split(/\r?\n/)
  if (trim) lines = lines.map(l => l.trim())
  if (removeEmpty) lines = lines.filter(l => l.trim())
  if (dedupe) {
    const seen = new Set()
    lines = lines.filter(l => {
      const key = ignoreCase ? l.toLowerCase() : l
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
  }
  const textCompare = (a, b) => a.localeCompare(b, undefined, { sensitivity: ignoreCase ? 'base' : 'variant', numeric: true })
  const num = (s) => { const n = parseFloat(s); return Number.isNaN(n) ? Infinity : n }
  if (order === 'az') lines.sort(textCompare)
  else if (order === 'za') lines.sort((a, b) => textCompare(b, a))
  else if (order === 'short') lines.sort((a, b) => a.length - b.length || textCompare(a, b))
  else if (order === 'long') lines.sort((a, b) => b.length - a.length || textCompare(a, b))
  else if (order === 'numeric') lines.sort((a, b) => num(a) - num(b) || textCompare(a, b))
  else if (order === 'reverse') lines.reverse()
  return lines.join('\n')
}

function SortLinesTool({ kit }) {
  const { TextArea, ActionButton, CopyButton, DownloadDropdown, EmptyState } = kit
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [order, setOrder] = useState('az')
  const [opts, setOpts] = useState({ ignoreCase: true, removeEmpty: false, dedupe: false, trim: true })

  return (
    <div className="workspace-grid two-col">
      <section className="panel">
        <TextArea label="Your lines" value={input} onChange={setInput} placeholder={'Paste your list here...\nOne item per line'} rows={13} />
        <div className="inline-actions"><ActionButton onClick={() => { setInput(''); setOutput('') }}><Trash2 size={15} />Clear text</ActionButton></div>
      </section>
      <section className="panel">
        <div className="panel-top"><div><h3>Sort options</h3><p>Choose an order and any cleanup.</p></div></div>
        <label className="field-wrap" style={{ marginBottom: '12px' }}>
          <span className="field-label">Sort order</span>
          <select value={order} onChange={e => setOrder(e.target.value)}>
            <option value="az">A to Z</option>
            <option value="za">Z to A</option>
            <option value="short">Shortest line first</option>
            <option value="long">Longest line first</option>
            <option value="numeric">Numeric (smallest first)</option>
            <option value="reverse">Reverse current order</option>
          </select>
        </label>
        <div className="option-list compact" style={{ marginBottom: '12px' }}>
          <label className="check-row"><input type="checkbox" checked={opts.ignoreCase} onChange={e => setOpts(o => ({ ...o, ignoreCase: e.target.checked }))} /><span>Ignore case</span></label>
          <label className="check-row"><input type="checkbox" checked={opts.trim} onChange={e => setOpts(o => ({ ...o, trim: e.target.checked }))} /><span>Trim spaces around lines</span></label>
          <label className="check-row"><input type="checkbox" checked={opts.removeEmpty} onChange={e => setOpts(o => ({ ...o, removeEmpty: e.target.checked }))} /><span>Remove empty lines</span></label>
          <label className="check-row"><input type="checkbox" checked={opts.dedupe} onChange={e => setOpts(o => ({ ...o, dedupe: e.target.checked }))} /><span>Remove duplicates</span></label>
        </div>
        <ActionButton variant="primary" onClick={() => setOutput(sortLines(input, { order, ...opts }))} disabled={!input}><Sparkles size={15} />Sort lines</ActionButton>
      </section>
      <section className="panel full-width">
        <div className="panel-top">
          <div><h3>Sorted lines</h3><p>{output ? `${output.split('\n').length.toLocaleString()} lines` : 'Your sorted list will appear here.'}</p></div>
          {output && <div style={{ display: 'flex', gap: '8px' }}><DownloadDropdown content={output} toolId="sortlines" /><CopyButton value={output} /></div>}
        </div>
        {output ? <pre className="result-text">{output}</pre> : <EmptyState text="Your sorted list will appear here." />}
      </section>
    </div>
  )
}

/* ------------------------------ Lorem ipsum ------------------------------ */
const LOREM_WORDS = ('lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum').split(' ')
const LOREM_START = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit'
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min
const randomWord = () => LOREM_WORDS[rand(0, LOREM_WORDS.length - 1)]

function makeSentence(startClassic) {
  if (startClassic) return `${LOREM_START}, sed do eiusmod tempor incididunt ut labore.`
  const len = rand(8, 16)
  const words = Array.from({ length: len }, randomWord)
  if (len > 10) words[rand(4, len - 4)] += ','
  const s = words.join(' ')
  return s.charAt(0).toUpperCase() + s.slice(1) + '.'
}

function generateLorem({ unit, count, classicStart }) {
  const n = Math.max(1, Math.min(count, unit === 'words' ? 5000 : unit === 'sentences' ? 500 : 100))
  if (unit === 'words') {
    const words = Array.from({ length: n }, randomWord)
    if (classicStart) {
      const start = LOREM_START.toLowerCase().replace(',', '').split(' ')
      words.splice(0, Math.min(start.length, n), ...start.slice(0, n))
    }
    const s = words.join(' ')
    return s.charAt(0).toUpperCase() + s.slice(1) + '.'
  }
  if (unit === 'sentences') {
    return Array.from({ length: n }, (_, i) => makeSentence(classicStart && i === 0)).join(' ')
  }
  return Array.from({ length: n }, (_, p) =>
    Array.from({ length: rand(4, 7) }, (_, i) => makeSentence(classicStart && p === 0 && i === 0)).join(' ')
  ).join('\n\n')
}

function LoremTool({ kit }) {
  const { ActionButton, CopyButton, DownloadDropdown, EmptyState } = kit
  const [unit, setUnit] = useState('paragraphs')
  const [count, setCount] = useState(3)
  const [classicStart, setClassicStart] = useState(true)
  const [output, setOutput] = useState('')

  return (
    <div className="workspace-grid two-col">
      <section className="panel">
        <div className="panel-top"><div><h3>Settings</h3><p>Choose how much text you need.</p></div></div>
        <label className="field-wrap" style={{ marginBottom: '12px' }}>
          <span className="field-label">Unit</span>
          <select value={unit} onChange={e => setUnit(e.target.value)}>
            <option value="paragraphs">Paragraphs</option>
            <option value="sentences">Sentences</option>
            <option value="words">Words</option>
          </select>
        </label>
        <label className="field-wrap" style={{ marginBottom: '12px' }}>
          <span className="field-label">Amount</span>
          <input type="number" min="1" value={count} onChange={e => setCount(Number(e.target.value) || 1)} />
        </label>
        <div className="option-list compact" style={{ marginBottom: '12px' }}>
          <label className="check-row"><input type="checkbox" checked={classicStart} onChange={e => setClassicStart(e.target.checked)} /><span>Start with "Lorem ipsum dolor sit amet"</span></label>
        </div>
        <ActionButton variant="primary" onClick={() => setOutput(generateLorem({ unit, count, classicStart }))}><Sparkles size={15} />Generate</ActionButton>
      </section>
      <section className="panel">
        <div className="panel-top">
          <div><h3>Placeholder text</h3><p>{output ? `${output.split(/\s+/).length.toLocaleString()} words` : 'Click Generate to create text.'}</p></div>
          {output && <div style={{ display: 'flex', gap: '8px' }}><DownloadDropdown content={output} toolId="lorem" /><CopyButton value={output} /></div>}
        </div>
        {output ? <pre className="result-text">{output}</pre> : <EmptyState text="Your placeholder text will appear here." />}
      </section>
    </div>
  )
}

/* ------------------------------ Word frequency ------------------------------ */
const STOP_WORDS = new Set('the a an and or but of to in on at for with is are was were be been it this that as by from i you he she they we not no so if then than'.split(' '))

function frequencyTable(text, { size, ignoreCommon }) {
  const tokens = (text.toLowerCase().match(/[\p{L}\p{N}']+/gu) || []).map(t => t.replace(/^'+|'+$/g, '')).filter(Boolean)
  const counts = new Map()
  for (let i = 0; i + size <= tokens.length; i++) {
    const parts = tokens.slice(i, i + size)
    if (ignoreCommon && size === 1 && STOP_WORDS.has(parts[0])) continue
    if (ignoreCommon && size > 1 && parts.every(p => STOP_WORDS.has(p))) continue
    const key = parts.join(' ')
    counts.set(key, (counts.get(key) || 0) + 1)
  }
  const total = tokens.length
  const rows = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 50)
    .map(([term, count]) => ({ term, count, pct: total ? (count / total) * 100 : 0 }))
  return { rows, total, unique: new Set(tokens).size }
}

function WordFrequencyTool({ kit }) {
  const { TextArea, ActionButton, CopyButton, Stat, EmptyState } = kit
  const [input, setInput] = useState('')
  const [size, setSize] = useState(1)
  const [ignoreCommon, setIgnoreCommon] = useState(true)
  const { rows, total, unique } = useMemo(() => frequencyTable(input, { size, ignoreCommon }), [input, size, ignoreCommon])
  const copyValue = rows.map(r => `${r.term}\t${r.count}\t${r.pct.toFixed(2)}%`).join('\n')

  return (
    <div className="workspace-grid">
      <section className="panel">
        <TextArea label="Your text" value={input} onChange={setInput} placeholder="Paste your article, essay or notes here..." rows={14} />
        <div className="inline-actions"><ActionButton onClick={() => setInput('')}><Trash2 size={15} />Clear text</ActionButton></div>
        <label className="field-wrap" style={{ marginTop: '12px' }}>
          <span className="field-label">Count</span>
          <select value={size} onChange={e => setSize(Number(e.target.value))}>
            <option value={1}>Single words</option>
            <option value={2}>Two-word phrases</option>
            <option value={3}>Three-word phrases</option>
          </select>
        </label>
        <div className="option-list compact" style={{ marginTop: '12px' }}>
          <label className="check-row"><input type="checkbox" checked={ignoreCommon} onChange={e => setIgnoreCommon(e.target.checked)} /><span>Ignore common words (the, and, of...)</span></label>
        </div>
      </section>
      <section className="panel">
        <div className="panel-top"><div><h3>Most frequent</h3><p>Top 50 results, updated as you type.</p></div>{rows.length > 0 && <CopyButton value={copyValue} />}</div>
        <div className="stats-grid" style={{ marginBottom: '12px' }}>
          <Stat label="Total words" value={total.toLocaleString()} />
          <Stat label="Unique words" value={unique.toLocaleString()} />
        </div>
        {rows.length > 0 ? (
          <div style={{ maxHeight: '340px', overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: 'var(--muted)' }}>
                  <th style={{ padding: '6px 4px' }}>Term</th><th style={{ padding: '6px 4px' }}>Count</th><th style={{ padding: '6px 4px' }}>Share</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr key={r.term} style={{ borderTop: '1px solid var(--line)' }}>
                    <td style={{ padding: '6px 4px' }}>{r.term}</td>
                    <td style={{ padding: '6px 4px' }}>{r.count}</td>
                    <td style={{ padding: '6px 4px' }}>{r.pct.toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <EmptyState text="Add text to see the most frequent words." />}
      </section>
    </div>
  )
}

/* ------------------------------ Readability ------------------------------ */
function countSyllables(word) {
  let w = word.toLowerCase().replace(/[^a-z]/g, '')
  if (!w) return 0
  if (w.length <= 3) return 1
  w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '')
  const groups = w.match(/[aeiouy]{1,2}/g)
  return groups ? groups.length : 1
}

function readabilityStats(text) {
  const words = text.match(/[A-Za-z']+/g) || []
  const sentenceCount = Math.max((text.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) || []).filter(s => /[A-Za-z]/.test(s)).length, words.length ? 1 : 0)
  const syllables = words.reduce((sum, w) => sum + countSyllables(w), 0)
  if (!words.length || !sentenceCount) return null
  const wps = words.length / sentenceCount
  const spw = syllables / words.length
  const ease = 206.835 - 1.015 * wps - 84.6 * spw
  const grade = 0.39 * wps + 11.8 * spw - 15.59
  return { words: words.length, sentences: sentenceCount, syllables, wps, spw, ease: Math.max(0, Math.min(100, ease)), grade: Math.max(0, grade) }
}

function easeLabel(score) {
  if (score >= 90) return 'Very easy to read'
  if (score >= 80) return 'Easy to read'
  if (score >= 70) return 'Fairly easy to read'
  if (score >= 60) return 'Plain English'
  if (score >= 50) return 'Fairly difficult'
  if (score >= 30) return 'Difficult'
  return 'Very difficult'
}

function ReadabilityTool({ kit }) {
  const { TextArea, ActionButton, Stat, EmptyState } = kit
  const [input, setInput] = useState('')
  const stats = useMemo(() => readabilityStats(input), [input])

  return (
    <div className="workspace-grid">
      <section className="panel">
        <TextArea label="Your text" value={input} onChange={setInput} placeholder="Paste at least a few sentences of English text..." rows={14} />
        <div className="inline-actions"><ActionButton onClick={() => setInput('')}><Trash2 size={15} />Clear text</ActionButton></div>
      </section>
      <section className="panel">
        <div className="panel-top"><div><h3>Readability</h3><p>Flesch Reading Ease and grade level.</p></div><span className="live-pill"><span />Live</span></div>
        {stats ? (
          <>
            <div className="reading-feature"><span>Flesch Reading Ease</span><strong>{stats.ease.toFixed(0)}<small> / 100</small></strong><p>{easeLabel(stats.ease)}</p></div>
            <div className="stats-grid">
              <Stat label="Grade level (Flesch-Kincaid)" value={stats.grade.toFixed(1)} />
              <Stat label="Words per sentence" value={stats.wps.toFixed(1)} />
              <Stat label="Syllables per word" value={stats.spw.toFixed(2)} />
              <Stat label="Sentences" value={stats.sentences.toLocaleString()} />
            </div>
            <div className="tip-box" style={{ marginTop: '12px' }}><span>Syllables are estimated, so treat scores as a guide. The formulas are designed for English.</span></div>
          </>
        ) : <EmptyState text="Add some text to see your readability score." />}
      </section>
    </div>
  )
}

/* ------------------------------ Speaking time ------------------------------ */
const SPEEDS = [
  { id: 'slow', label: 'Slow', wpm: 110 },
  { id: 'average', label: 'Average', wpm: 130 },
  { id: 'presentation', label: 'Presentation', wpm: 150 },
  { id: 'fast', label: 'Fast', wpm: 170 },
]

function formatDuration(totalSeconds) {
  const s = Math.round(totalSeconds)
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  if (h > 0) return `${h}h ${m}m ${sec}s`
  return `${m}m ${String(sec).padStart(2, '0')}s`
}

const REFERENCE_MINUTES = [1, 2, 3, 5, 7, 10, 15, 20, 30]

function SpeakingTimeTool({ kit, countStats }) {
  const { TextArea, ActionButton, Stat } = kit
  const [input, setInput] = useState('')
  const [speed, setSpeed] = useState('presentation')
  const [spokenMin, setSpokenMin] = useState('')
  const [spokenSec, setSpokenSec] = useState('')
  const words = useMemo(() => countStats(input).words, [input, countStats])
  const current = SPEEDS.find(s => s.id === speed)
  const spokenSeconds = (Number(spokenMin) || 0) * 60 + (Number(spokenSec) || 0)
  const myWpm = words > 0 && spokenSeconds > 0 ? words / (spokenSeconds / 60) : null
  const closest = myWpm ? SPEEDS.reduce((best, s) => (Math.abs(s.wpm - myWpm) < Math.abs(best.wpm - myWpm) ? s : best), SPEEDS[0]) : null
  const cell = { padding: '7px 6px', borderTop: '1px solid var(--line)' }

  return (
    <div className="workspace-grid">
      <section className="panel">
        <TextArea label="Paste your speech or script" value={input} onChange={setInput} placeholder="Paste your speech, presentation notes or video script..." rows={14} />
        <div className="inline-actions"><ActionButton onClick={() => setInput('')}><Trash2 size={15} />Clear text</ActionButton></div>
      </section>
      <section className="panel">
        <div className="panel-top"><div><h3>Speaking time</h3><p>Choose a speaking speed.</p></div></div>
        <label className="field-wrap" style={{ marginBottom: '12px' }}>
          <span className="field-label">Speaking speed</span>
          <select value={speed} onChange={e => setSpeed(e.target.value)}>
            {SPEEDS.map(s => <option key={s.id} value={s.id}>{s.label} · {s.wpm} wpm</option>)}
          </select>
        </label>
        <div className="reading-feature"><span>Estimated speaking time</span><strong>{formatDuration(words / current.wpm * 60)}</strong><p>{words.toLocaleString()} words at {current.wpm} words per minute.</p></div>
        <div className="stats-grid">
          {SPEEDS.map(s => <Stat key={s.id} label={`${s.label} · ${s.wpm} wpm`} value={formatDuration(words / s.wpm * 60)} />)}
        </div>
        <div className="tip-box" style={{ marginTop: '12px' }}><span>Estimates assume continuous speech. Add time for pauses, slides and questions.</span></div>
      </section>

      <section className="panel">
        <div className="panel-top"><div><h3>Your speaking speed</h3><p>Read the script aloud with a timer, then enter how long it took.</p></div></div>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
          <label className="field-wrap"><span className="field-label">Minutes</span><input type="number" min="0" value={spokenMin} onChange={e => setSpokenMin(e.target.value)} placeholder="0" /></label>
          <label className="field-wrap"><span className="field-label">Seconds</span><input type="number" min="0" max="59" value={spokenSec} onChange={e => setSpokenSec(e.target.value)} placeholder="0" /></label>
        </div>
        {myWpm ? (
          <div className="reading-feature"><span>Your speaking speed</span><strong>{Math.round(myWpm)}<small> wpm</small></strong><p>Closest to the {closest.label.toLowerCase()} pace ({closest.wpm} wpm).</p></div>
        ) : (
          <div className="tip-box"><span>Paste your script on the left and enter your time to see your words per minute.</span></div>
        )}
      </section>

      <section className="panel">
        <div className="panel-top"><div><h3>How many words is a speech?</h3><p>Approximate word counts by speech length.</p></div></div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: 'var(--muted)' }}>
                <th style={{ padding: '6px' }}>Length</th>
                {SPEEDS.map(s => <th key={s.id} style={{ padding: '6px' }}>{s.wpm} wpm</th>)}
              </tr>
            </thead>
            <tbody>
              {REFERENCE_MINUTES.map(m => (
                <tr key={m}>
                  <td style={cell}>{m} min</td>
                  {SPEEDS.map(s => <td key={s.id} style={cell}>{(m * s.wpm).toLocaleString()}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

/* ------------------------------ Fancy text ------------------------------ */
function mapStyle(text, { upper, lower, digit, exceptions = {} }) {
  return Array.from(text).map(ch => {
    if (exceptions[ch]) return exceptions[ch]
    const c = ch.codePointAt(0)
    if (upper != null && c >= 65 && c <= 90) return String.fromCodePoint(upper + c - 65)
    if (lower != null && c >= 97 && c <= 122) return String.fromCodePoint(lower + c - 97)
    if (digit != null && c >= 48 && c <= 57) return String.fromCodePoint(digit + c - 48)
    return ch
  }).join('')
}

const CIRCLED_DIGITS = { '0': '⓪', '1': '①', '2': '②', '3': '③', '4': '④', '5': '⑤', '6': '⑥', '7': '⑦', '8': '⑧', '9': '⑨' }
const SMALL_CAPS = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ'

const FANCY_STYLES = [
  { name: 'Bold', fn: t => mapStyle(t, { upper: 0x1D400, lower: 0x1D41A, digit: 0x1D7CE }) },
  { name: 'Italic', fn: t => mapStyle(t, { upper: 0x1D434, lower: 0x1D44E, exceptions: { h: 'ℎ' } }) },
  { name: 'Bold italic', fn: t => mapStyle(t, { upper: 0x1D468, lower: 0x1D482 }) },
  { name: 'Script', fn: t => mapStyle(t, { upper: 0x1D49C, lower: 0x1D4B6, exceptions: { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' } }) },
  { name: 'Bold script', fn: t => mapStyle(t, { upper: 0x1D4D0, lower: 0x1D4EA }) },
  { name: 'Gothic', fn: t => mapStyle(t, { upper: 0x1D504, lower: 0x1D51E, exceptions: { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' } }) },
  { name: 'Double-struck', fn: t => mapStyle(t, { upper: 0x1D538, lower: 0x1D552, digit: 0x1D7D8, exceptions: { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' } }) },
  { name: 'Sans', fn: t => mapStyle(t, { upper: 0x1D5A0, lower: 0x1D5BA, digit: 0x1D7E2 }) },
  { name: 'Sans bold', fn: t => mapStyle(t, { upper: 0x1D5D4, lower: 0x1D5EE, digit: 0x1D7EC }) },
  { name: 'Sans italic', fn: t => mapStyle(t, { upper: 0x1D608, lower: 0x1D622 }) },
  { name: 'Monospace', fn: t => mapStyle(t, { upper: 0x1D670, lower: 0x1D68A, digit: 0x1D7F6 }) },
  { name: 'Circled', fn: t => mapStyle(t, { upper: 0x24B6, lower: 0x24D0, exceptions: CIRCLED_DIGITS }) },
  { name: 'Full width', fn: t => mapStyle(t, { upper: 0xFF21, lower: 0xFF41, digit: 0xFF10, exceptions: { ' ': '\u3000' } }) },
  { name: 'Small caps', fn: t => Array.from(t).map(ch => { const c = ch.toLowerCase(); return c >= 'a' && c <= 'z' ? SMALL_CAPS[c.charCodeAt(0) - 97] : ch }).join('') },
]

function MiniCopy({ value }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      window.alert('Clipboard access is unavailable. Please select and copy the text manually.')
    }
  }
  return <button className="button" onClick={copy} style={{ flexShrink: 0 }}>{copied ? 'Copied' : 'Copy'}</button>
}

function FancyTextTool({ kit }) {
  const { TextArea, ActionButton } = kit
  const [input, setInput] = useState('Wordflow')
  const results = useMemo(() => FANCY_STYLES.map(s => ({ name: s.name, text: input ? s.fn(input) : '' })), [input])

  return (
    <div className="workspace-grid">
      <section className="panel">
        <TextArea label="Your text" value={input} onChange={setInput} placeholder="Type your text here..." rows={6} />
        <div className="inline-actions"><ActionButton onClick={() => setInput('')}><Trash2 size={15} />Clear text</ActionButton></div>
        <div className="tip-box" style={{ marginTop: '12px' }}><span>These are Unicode characters, not real fonts. Some apps may show boxes, and screen readers may not read them well.</span></div>
      </section>
      <section className="panel">
        <div className="panel-top"><div><h3>Styles</h3><p>Click Copy next to the style you like.</p></div></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '420px', overflow: 'auto' }}>
          {results.map(r => (
            <div key={r.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', padding: '8px 10px', border: '1px solid var(--line)', borderRadius: '10px', background: 'var(--surface-2)' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '9px', color: 'var(--muted)', marginBottom: '2px' }}>{r.name}</div>
                <div style={{ fontSize: '14px', overflowWrap: 'anywhere' }}>{r.text || '—'}</div>
              </div>
              {r.text && <MiniCopy value={r.text} />}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

/* ------------------------------ JSON formatter ------------------------------ */
function sortKeysDeep(value) {
  if (Array.isArray(value)) return value.map(sortKeysDeep)
  if (value && typeof value === 'object') {
    return Object.keys(value).sort().reduce((acc, k) => { acc[k] = sortKeysDeep(value[k]); return acc }, {})
  }
  return value
}

function describeJsonError(err, text) {
  const msg = err instanceof Error ? err.message : 'Invalid JSON'
  if (/line \d+ column \d+/.test(msg)) return msg
  const match = msg.match(/position (\d+)/)
  if (match) {
    const pos = Number(match[1])
    const before = text.slice(0, pos)
    const line = before.split('\n').length
    const col = pos - before.lastIndexOf('\n')
    return `${msg} (line ${line}, column ${col})`
  }
  return msg
}

function JsonTool({ kit }) {
  const { TextArea, ActionButton, CopyButton, DownloadDropdown, EmptyState } = kit
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [indent, setIndent] = useState('2')
  const [sortKeys, setSortKeys] = useState(false)
  const [status, setStatus] = useState({ ok: null, message: '' })

  const run = (mode) => {
    try {
      let parsed = JSON.parse(input)
      if (sortKeys) parsed = sortKeysDeep(parsed)
      const space = indent === 'tab' ? '\t' : Number(indent)
      setOutput(mode === 'minify' ? JSON.stringify(parsed) : JSON.stringify(parsed, null, space))
      setStatus({ ok: true, message: 'Valid JSON' })
    } catch (err) {
      setOutput('')
      setStatus({ ok: false, message: describeJsonError(err, input) })
    }
  }

  return (
    <div className="workspace-grid two-col">
      <section className="panel">
        <TextArea label="JSON input" value={input} onChange={setInput} placeholder={'Paste your JSON here...\n{"name":"Wordflow","tools":19}'} rows={13} />
        <div className="inline-actions"><ActionButton onClick={() => { setInput(''); setOutput(''); setStatus({ ok: null, message: '' }) }}><Trash2 size={15} />Clear text</ActionButton></div>
      </section>
      <section className="panel">
        <div className="panel-top"><div><h3>Options</h3><p>Format, validate or minify your JSON.</p></div></div>
        <label className="field-wrap" style={{ marginBottom: '12px' }}>
          <span className="field-label">Indentation</span>
          <select value={indent} onChange={e => setIndent(e.target.value)}>
            <option value="2">2 spaces</option>
            <option value="4">4 spaces</option>
            <option value="tab">Tab</option>
          </select>
        </label>
        <div className="option-list compact" style={{ marginBottom: '12px' }}>
          <label className="check-row"><input type="checkbox" checked={sortKeys} onChange={e => setSortKeys(e.target.checked)} /><span>Sort keys alphabetically</span></label>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <ActionButton variant="primary" onClick={() => run('format')} disabled={!input.trim()}><Sparkles size={15} />Format</ActionButton>
          <ActionButton onClick={() => run('minify')} disabled={!input.trim()}>Minify</ActionButton>
        </div>
        {status.ok !== null && (
          <p className={status.ok ? '' : 'over-text'} style={{ marginTop: '12px', fontSize: '11px', fontWeight: 600, overflowWrap: 'anywhere' }}>{status.ok ? '✓ Valid JSON' : `✗ ${status.message}`}</p>
        )}
      </section>
      <section className="panel full-width">
        <div className="panel-top">
          <div><h3>Result</h3><p>{output ? `${output.length.toLocaleString()} characters` : 'Your formatted JSON will appear here.'}</p></div>
          {output && <div style={{ display: 'flex', gap: '8px' }}><DownloadDropdown content={output} toolId="json" /><CopyButton value={output} /></div>}
        </div>
        {output ? <pre className="result-text">{output}</pre> : <EmptyState />}
      </section>
    </div>
  )
}

/* ------------------------------ Base64 ------------------------------ */
function base64Encode(text, urlSafe) {
  const bytes = new TextEncoder().encode(text)
  let bin = ''
  bytes.forEach(b => { bin += String.fromCharCode(b) })
  let out = btoa(bin)
  if (urlSafe) out = out.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  return out
}

function base64Decode(text) {
  let s = text.replace(/\s/g, '').replace(/-/g, '+').replace(/_/g, '/')
  while (s.length % 4 !== 0) s += '='
  const bin = atob(s)
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0))
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
}

function Base64Tool({ kit }) {
  const { TextArea, ActionButton, CopyButton, DownloadDropdown, EmptyState } = kit
  const [mode, setMode] = useState('encode')
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [urlSafe, setUrlSafe] = useState(false)
  const [error, setError] = useState('')

  const run = () => {
    try {
      setOutput(mode === 'encode' ? base64Encode(input, urlSafe) : base64Decode(input))
      setError('')
    } catch {
      setOutput('')
      setError(mode === 'encode' ? 'Could not encode this text.' : 'Invalid Base64 input. Check for missing or extra characters.')
    }
  }

  return (
    <div className="workspace-grid two-col">
      <section className="panel">
        <TextArea label={mode === 'encode' ? 'Text to encode' : 'Base64 to decode'} value={input} onChange={setInput} placeholder={mode === 'encode' ? 'Type or paste text here...' : 'Paste Base64 here...'} rows={13} />
        <div className="inline-actions"><ActionButton onClick={() => { setInput(''); setOutput(''); setError('') }}><Trash2 size={15} />Clear text</ActionButton></div>
      </section>
      <section className="panel">
        <div className="panel-top"><div><h3>Mode</h3><p>Choose whether to encode or decode.</p></div></div>
        <div className="case-grid" style={{ marginBottom: '12px' }}>
          {[['encode', 'Encode'], ['decode', 'Decode']].map(([id, label]) => (
            <button key={id} className={`case-button ${mode === id ? 'selected' : ''}`} onClick={() => { setMode(id); setOutput(''); setError('') }}>{label}</button>
          ))}
        </div>
        {mode === 'encode' && (
          <div className="option-list compact" style={{ marginBottom: '12px' }}>
            <label className="check-row"><input type="checkbox" checked={urlSafe} onChange={e => setUrlSafe(e.target.checked)} /><span>URL-safe output (- and _ instead of + and /)</span></label>
          </div>
        )}
        <ActionButton variant="primary" onClick={run} disabled={!input}><Sparkles size={15} />{mode === 'encode' ? 'Encode to Base64' : 'Decode from Base64'}</ActionButton>
        {error && <p className="over-text" style={{ marginTop: '10px', fontSize: '11px' }}>{error}</p>}
      </section>
      <section className="panel full-width">
        <div className="panel-top">
          <div><h3>Result</h3><p>{output ? `${output.length.toLocaleString()} characters` : 'Your result will appear here.'}</p></div>
          {output && <div style={{ display: 'flex', gap: '8px' }}><DownloadDropdown content={output} toolId="base64" /><CopyButton value={output} /></div>}
        </div>
        {output ? <pre className="result-text">{output}</pre> : <EmptyState />}
      </section>
    </div>
  )
}

/* ------------------------------ Dispatcher ------------------------------ */
export default function NewToolBody({ ui, kit, countStats }) {
  switch (ui) {
    case 'linebreaks': return <LineBreaksTool kit={kit} />
    case 'findreplace': return <FindReplaceTool kit={kit} />
    case 'sortlines': return <SortLinesTool kit={kit} />
    case 'lorem': return <LoremTool kit={kit} />
    case 'wordfreq': return <WordFrequencyTool kit={kit} />
    case 'readability': return <ReadabilityTool kit={kit} />
    case 'speaking': return <SpeakingTimeTool kit={kit} countStats={countStats} />
    case 'fancy': return <FancyTextTool kit={kit} />
    case 'json': return <JsonTool kit={kit} />
    case 'base64': return <Base64Tool kit={kit} />
    default: return null
  }
}
