import React, { useEffect, useMemo, useState } from 'react'
import QRCode from 'qrcode'
import { Download, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react'

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: '10px',
  border: '1px solid var(--line)',
  background: 'var(--surface-solid)',
  color: 'var(--text)',
  fontSize: '13px',
  outline: 'none',
  boxSizing: 'border-box',
}

// ==========================================
// GENERATOR 1: QR CODE GENERATOR
// ==========================================
function QrCodeGenerator({ kit }) {
  const { ActionButton, CopyButton } = kit
  const [type, setType] = useState('url') // url | wifi | email
  const [text, setText] = useState('https://www.getwordflow.com')
  const [wifi, setWifi] = useState({ ssid: '', password: '', encryption: 'WPA', hidden: false })
  const [email, setEmail] = useState({ to: '', subject: '', body: '' })
  const [size, setSize] = useState(320)
  const [ecLevel, setEcLevel] = useState('M')
  const [fg, setFg] = useState('#181615')
  const [bg, setBg] = useState('#FFFFFF')
  const [pngUrl, setPngUrl] = useState('')
  const [svgStr, setSvgStr] = useState('')

  const payload = useMemo(() => {
    if (type === 'wifi') {
      if (!wifi.ssid.trim()) return ''
      const esc = (s) => s.replace(/([\\;,:"])/g, '\\$1')
      return `WIFI:T:${wifi.encryption};S:${esc(wifi.ssid)};P:${esc(wifi.password)};H:${wifi.hidden ? 'true' : 'false'};;`
    }
    if (type === 'email') {
      if (!email.to.trim()) return ''
      const params = new URLSearchParams()
      if (email.subject) params.set('subject', email.subject)
      if (email.body) params.set('body', email.body)
      const q = params.toString()
      return `mailto:${email.to.trim()}${q ? `?${q}` : ''}`
    }
    return text.trim()
  }, [type, text, wifi, email])

  useEffect(() => {
    let active = true
    if (!payload) {
      setPngUrl('')
      setSvgStr('')
      return
    }
    const opts = { width: size, margin: 2, errorCorrectionLevel: ecLevel, color: { dark: fg, light: bg } }
    QRCode.toDataURL(payload, opts)
      .then((url) => { if (active) setPngUrl(url) })
      .catch(() => { if (active) setPngUrl('') })
    QRCode.toString(payload, { ...opts, type: 'svg' })
      .then((svg) => { if (active) setSvgStr(svg) })
      .catch(() => { if (active) setSvgStr('') })
    return () => { active = false }
  }, [payload, size, ecLevel, fg, bg])

  const downloadPng = () => {
    if (!pngUrl) return
    const a = document.createElement('a')
    a.href = pngUrl
    a.download = 'wordflow-qrcode.png'
    a.click()
  }

  const downloadSvg = () => {
    if (!svgStr) return
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'wordflow-qrcode.svg'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="workspace-grid two-col">
      <section className="panel">
        <div className="panel-top">
          <div>
            <h3>QR Code Content</h3>
            <p>Static codes never expire and stay inside your browser.</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
          {[['url', 'Link / Text'], ['wifi', 'Wi-Fi'], ['email', 'Email']].map(([id, lbl]) => (
            <button key={id} type="button" className={`filter-chip ${type === id ? 'selected' : ''}`} onClick={() => setType(id)}>
              {lbl}
            </button>
          ))}
        </div>

        {type === 'url' && (
          <label className="field-wrap">
            <span className="field-label">URL or Plain Text</span>
            <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="https://example.com or any text..." />
          </label>
        )}

        {type === 'wifi' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label className="field-wrap" style={{ marginBottom: 0 }}>
              <span className="field-label">Network Name (SSID)</span>
              <input value={wifi.ssid} onChange={(e) => setWifi((p) => ({ ...p, ssid: e.target.value }))} placeholder="MyHomeWiFi" style={inputStyle} />
            </label>
            <label className="field-wrap" style={{ marginBottom: 0 }}>
              <span className="field-label">Password</span>
              <input value={wifi.password} onChange={(e) => setWifi((p) => ({ ...p, password: e.target.value }))} placeholder="Wi-Fi password" style={inputStyle} />
            </label>
            <label className="field-wrap" style={{ marginBottom: 0 }}>
              <span className="field-label">Encryption</span>
              <select value={wifi.encryption} onChange={(e) => setWifi((p) => ({ ...p, encryption: e.target.value }))}>
                <option value="WPA">WPA / WPA2 / WPA3</option>
                <option value="WEP">WEP</option>
                <option value="nopass">None (Open)</option>
              </select>
            </label>
            <label className="check-row">
              <input type="checkbox" checked={wifi.hidden} onChange={(e) => setWifi((p) => ({ ...p, hidden: e.target.checked }))} />
              <span>Hidden network</span>
            </label>
          </div>
        )}

        {type === 'email' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label className="field-wrap" style={{ marginBottom: 0 }}>
              <span className="field-label">Recipient Email</span>
              <input value={email.to} onChange={(e) => setEmail((p) => ({ ...p, to: e.target.value }))} placeholder="hello@example.com" style={inputStyle} />
            </label>
            <label className="field-wrap" style={{ marginBottom: 0 }}>
              <span className="field-label">Subject</span>
              <input value={email.subject} onChange={(e) => setEmail((p) => ({ ...p, subject: e.target.value }))} placeholder="Optional subject" style={inputStyle} />
            </label>
            <label className="field-wrap" style={{ marginBottom: 0 }}>
              <span className="field-label">Message</span>
              <textarea rows={3} value={email.body} onChange={(e) => setEmail((p) => ({ ...p, body: e.target.value }))} placeholder="Optional message..." />
            </label>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '14px' }}>
          <label className="field-wrap" style={{ marginBottom: 0 }}>
            <span className="field-label">Size ({size}px)</span>
            <select value={size} onChange={(e) => setSize(Number(e.target.value))}>
              <option value={240}>240 × 240</option>
              <option value={320}>320 × 320</option>
              <option value={512}>512 × 512</option>
              <option value={1024}>1024 × 1024</option>
            </select>
          </label>
          <label className="field-wrap" style={{ marginBottom: 0 }}>
            <span className="field-label">Error Correction</span>
            <select value={ecLevel} onChange={(e) => setEcLevel(e.target.value)}>
              <option value="L">Low (7%)</option>
              <option value="M">Medium (15%)</option>
              <option value="Q">Quartile (25%)</option>
              <option value="H">High (30%)</option>
            </select>
          </label>
          <label className="field-wrap" style={{ marginBottom: 0 }}>
            <span className="field-label">Foreground</span>
            <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} style={{ width: '100%', height: '38px', borderRadius: '8px', border: '1px solid var(--line)', background: 'var(--surface-solid)', cursor: 'pointer', padding: '2px' }} />
          </label>
          <label className="field-wrap" style={{ marginBottom: 0 }}>
            <span className="field-label">Background</span>
            <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} style={{ width: '100%', height: '38px', borderRadius: '8px', border: '1px solid var(--line)', background: 'var(--surface-solid)', cursor: 'pointer', padding: '2px' }} />
          </label>
        </div>
      </section>

      <section className="panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
        <div className="panel-top" style={{ width: '100%' }}>
          <div>
            <h3>Live Preview</h3>
            <p>Updates automatically as you type.</p>
          </div>
        </div>
        <div style={{ width: '240px', height: '240px', borderRadius: '14px', border: '1px solid var(--line)', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px' }}>
          {pngUrl ? (
            <img src={pngUrl} alt="Generated QR code" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          ) : (
            <span style={{ fontSize: '12px', color: 'var(--muted)', textAlign: 'center' }}>Enter content to generate your QR code</span>
          )}
        </div>
        <div className="inline-actions" style={{ justifyContent: 'center', width: '100%' }}>
          <ActionButton variant="primary" onClick={downloadPng} disabled={!pngUrl}>
            <Download size={15} /> Download PNG
          </ActionButton>
          <ActionButton onClick={downloadSvg} disabled={!svgStr}>
            <Download size={15} /> Download SVG
          </ActionButton>
          {payload && <CopyButton value={payload} />}
        </div>
        <div className="tip-box" style={{ width: '100%' }}>
          <ShieldCheck size={17} />
          <span>Static QR code: your data is encoded directly in the image and never uploaded.</span>
        </div>
      </section>
    </div>
  )
}

// ==========================================
// GENERATOR 2: PASSWORD GENERATOR
// ==========================================
function makePassword(length, opts) {
  let pool = ''
  if (opts.lower) pool += opts.noSimilar ? 'abcdefghijkmnopqrstuvwxyz' : 'abcdefghijklmnopqrstuvwxyz'
  if (opts.upper) pool += opts.noSimilar ? 'ABCDEFGHJKLMNPQRSTUVWXYZ' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  if (opts.nums) pool += opts.noSimilar ? '23456789' : '0123456789'
  if (opts.syms) pool += '!@#$%^&*()-_=+[]{};:,.?'
  if (!pool) return ''
  const arr = new Uint32Array(length)
  crypto.getRandomValues(arr)
  return Array.from(arr, (n) => pool[n % pool.length]).join('')
}

function PasswordGenerator({ kit }) {
  const { ActionButton, CopyButton, Stat } = kit
  const [length, setLength] = useState(20)
  const [opts, setOpts] = useState({ lower: true, upper: true, nums: true, syms: true, noSimilar: false })
  const [password, setPassword] = useState(() => makePassword(20, { lower: true, upper: true, nums: true, syms: true, noSimilar: false }))

  const regenerate = (nextLen = length, nextOpts = opts) => setPassword(makePassword(nextLen, nextOpts))

  const poolSize =
    (opts.lower ? (opts.noSimilar ? 25 : 26) : 0) +
    (opts.upper ? (opts.noSimilar ? 24 : 26) : 0) +
    (opts.nums ? (opts.noSimilar ? 8 : 10) : 0) +
    (opts.syms ? 23 : 0)
  const entropy = poolSize > 0 ? Math.round(length * Math.log2(poolSize)) : 0
  const strength =
    entropy >= 90
      ? { label: 'Very Strong', color: '#4E9F7A' }
      : entropy >= 65
        ? { label: 'Strong', color: '#4E9F7A' }
        : entropy >= 45
          ? { label: 'Moderate', color: '#D99B26' }
          : { label: 'Weak', color: '#C96A5B' }

  return (
    <div className="workspace-grid two-col">
      <section className="panel">
        <div className="panel-top">
          <div>
            <h3>Password Options</h3>
            <p>Generated locally with Web Crypto API.</p>
          </div>
        </div>
        <label className="field-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span className="field-label" style={{ margin: 0 }}>Length</span>
            <strong style={{ fontSize: '13px', color: 'var(--text)' }}>{length} characters</strong>
          </div>
          <input
            type="range"
            min={8}
            max={64}
            value={length}
            onChange={(e) => {
              const n = Number(e.target.value)
              setLength(n)
              regenerate(n, opts)
            }}
            style={{ width: '100%', accentColor: 'var(--accent)' }}
          />
        </label>
        <div className="option-list" style={{ marginTop: '12px' }}>
          {[
            ['lower', 'Lowercase letters (a-z)'],
            ['upper', 'Uppercase letters (A-Z)'],
            ['nums', 'Numbers (0-9)'],
            ['syms', 'Symbols (!@#$%^&*...)'],
            ['noSimilar', 'Exclude look-alike characters (I, l, 1, O, 0)'],
          ].map(([k, lbl]) => (
            <label className="check-row" key={k}>
              <input
                type="checkbox"
                checked={opts[k]}
                onChange={(e) => {
                  const next = { ...opts, [k]: e.target.checked }
                  setOpts(next)
                  regenerate(length, next)
                }}
              />
              <span>{lbl}</span>
            </label>
          ))}
        </div>
        <ActionButton variant="primary" onClick={() => regenerate()} disabled={!poolSize}>
          <RefreshCw size={15} /> Generate new
        </ActionButton>
      </section>

      <section className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="panel-top">
          <div>
            <h3>Generated Password</h3>
            <p>Copy straight into your password manager.</p>
          </div>
        </div>
        <div style={{ padding: '18px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface-solid)', fontFamily: 'monospace', fontSize: '16px', wordBreak: 'break-all', minHeight: '72px', display: 'flex', alignItems: 'center', color: 'var(--text)' }}>
          {password || 'Select at least one character type.'}
        </div>
        <div className="stats-grid">
          <Stat label="Strength" value={<span style={{ color: strength.color }}>{strength.label}</span>} />
          <Stat label="Entropy" value={`${entropy} bits`} />
        </div>
        <div className="inline-actions">
          <CopyButton value={password} />
          <ActionButton onClick={() => regenerate()} disabled={!poolSize}>
            <RefreshCw size={15} /> Refresh
          </ActionButton>
        </div>
        <div className="tip-box">
          <ShieldCheck size={17} />
          <span>Created on your device with <code>crypto.getRandomValues</code>. Never sent or stored.</span>
        </div>
      </section>
    </div>
  )
}

// ==========================================
// GENERATOR 3: UUID GENERATOR (v4 & v7)
// ==========================================
function generateUuidV7() {
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  const ts = Date.now()
  bytes[0] = (ts / 2 ** 40) & 0xff
  bytes[1] = (ts / 2 ** 32) & 0xff
  bytes[2] = (ts / 2 ** 24) & 0xff
  bytes[3] = (ts / 2 ** 16) & 0xff
  bytes[4] = (ts / 2 ** 8) & 0xff
  bytes[5] = ts & 0xff
  bytes[6] = (bytes[6] & 0x0f) | 0x70
  bytes[8] = (bytes[8] & 0x3f) | 0x80
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

function generateUuidV4() {
  if (crypto.randomUUID) return crypto.randomUUID()
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  bytes[6] = (bytes[6] & 0x0f) | 0x40
  bytes[8] = (bytes[8] & 0x3f) | 0x80
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

function UuidGenerator({ kit }) {
  const { ActionButton, CopyButton, DownloadDropdown } = kit
  const [version, setVersion] = useState('v4')
  const [count, setCount] = useState(5)
  const [upper, setUpper] = useState(false)
  const [noHyphens, setNoHyphens] = useState(false)
  const [braces, setBraces] = useState(false)
  const [list, setList] = useState(() => Array.from({ length: 5 }, () => generateUuidV4()))

  const generate = (nextVer = version, nextCount = count) => {
    const safeCount = Math.min(100, Math.max(1, Number(nextCount) || 1))
    setList(Array.from({ length: safeCount }, () => (nextVer === 'v7' ? generateUuidV7() : generateUuidV4())))
  }

  const formatted = useMemo(
    () =>
      list
        .map((id) => {
          let out = noHyphens ? id.replace(/-/g, '') : id
          if (upper) out = out.toUpperCase()
          return braces ? `{${out}}` : out
        })
        .join('\n'),
    [list, upper, noHyphens, braces]
  )

  return (
    <div className="workspace-grid two-col">
      <section className="panel">
        <div className="panel-top">
          <div>
            <h3>UUID Settings</h3>
            <p>Generate random v4 or time-ordered v7 IDs.</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '6px', marginBottom: '14px' }}>
          <button type="button" className={`filter-chip ${version === 'v4' ? 'selected' : ''}`} onClick={() => { setVersion('v4'); generate('v4', count) }}>
            UUID v4 (Random)
          </button>
          <button type="button" className={`filter-chip ${version === 'v7' ? 'selected' : ''}`} onClick={() => { setVersion('v7'); generate('v7', count) }}>
            UUID v7 (Time-ordered)
          </button>
        </div>
        <label className="field-wrap">
          <span className="field-label">Quantity (1–100)</span>
          <input type="number" min={1} max={100} value={count} onChange={(e) => setCount(e.target.value)} style={inputStyle} />
        </label>
        <div className="option-list" style={{ marginTop: '12px' }}>
          <label className="check-row"><input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} /><span>Uppercase</span></label>
          <label className="check-row"><input type="checkbox" checked={noHyphens} onChange={(e) => setNoHyphens(e.target.checked)} /><span>Remove hyphens</span></label>
          <label className="check-row"><input type="checkbox" checked={braces} onChange={(e) => setBraces(e.target.checked)} /><span>Wrap in braces &#123; &#125;</span></label>
        </div>
        <ActionButton variant="primary" onClick={() => generate()}>
          <Sparkles size={15} /> Generate UUIDs
        </ActionButton>
      </section>

      <section className="panel">
        <div className="panel-top">
          <div>
            <h3>Generated IDs</h3>
            <p>{list.length} UUID{list.length === 1 ? '' : 's'} ({version})</p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <DownloadDropdown content={formatted} toolId="uuid" />
            <CopyButton value={formatted} />
          </div>
        </div>
        <pre className="result-text" style={{ fontFamily: 'monospace', maxHeight: '340px', overflowY: 'auto' }}>{formatted}</pre>
      </section>
    </div>
  )
}

// ==========================================
// GENERATOR 4: UNIX TIMESTAMP CONVERTER
// ==========================================
function TimestampConverter({ kit }) {
  const { CopyButton, Stat } = kit
  const [nowMs, setNowMs] = useState(() => Date.now())
  const [epochInput, setEpochInput] = useState(() => String(Math.floor(Date.now() / 1000)))
  const [dateInput, setDateInput] = useState(() => new Date().toISOString().slice(0, 16))

  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const parsedEpoch = useMemo(() => {
    const raw = epochInput.trim()
    if (!raw || isNaN(Number(raw))) return null
    const num = Number(raw)
    const ms = Math.abs(num) < 1e12 ? num * 1000 : num
    const d = new Date(ms)
    return isNaN(d.getTime()) ? null : { date: d, isMs: Math.abs(num) >= 1e12 }
  }, [epochInput])

  const parsedDate = useMemo(() => {
    if (!dateInput) return null
    const d = new Date(dateInput)
    return isNaN(d.getTime()) ? null : d
  }, [dateInput])

  return (
    <div className="workspace-grid two-col">
      <section className="panel full-width">
        <div className="panel-top">
          <div>
            <h3>Current Unix Time</h3>
            <p>Live ticking epoch time.</p>
          </div>
        </div>
        <div className="stats-grid">
          <Stat label="Seconds (10-digit)" value={Math.floor(nowMs / 1000)} />
          <Stat label="Milliseconds (13-digit)" value={nowMs} />
        </div>
        <div className="inline-actions" style={{ marginTop: '12px' }}>
          <CopyButton value={String(Math.floor(nowMs / 1000))} />
        </div>
      </section>

      <section className="panel">
        <div className="panel-top">
          <div>
            <h3>Epoch → Date</h3>
            <p>Auto-detects seconds & milliseconds.</p>
          </div>
        </div>
        <label className="field-wrap">
          <span className="field-label">Unix Timestamp</span>
          <input value={epochInput} onChange={(e) => setEpochInput(e.target.value)} placeholder="e.g. 1766248800" style={inputStyle} />
        </label>
        {parsedEpoch ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px', fontSize: '12px' }}>
            <div><strong style={{ color: 'var(--text)' }}>UTC:</strong> <span style={{ color: 'var(--muted)' }}>{parsedEpoch.date.toUTCString()}</span></div>
            <div><strong style={{ color: 'var(--text)' }}>Local:</strong> <span style={{ color: 'var(--muted)' }}>{parsedEpoch.date.toString()}</span></div>
            <div><strong style={{ color: 'var(--text)' }}>ISO 8601:</strong> <span style={{ color: 'var(--muted)' }}>{parsedEpoch.date.toISOString()}</span></div>
            <div style={{ color: 'var(--accent)', fontSize: '11px' }}>Detected as {parsedEpoch.isMs ? 'milliseconds' : 'seconds'}</div>
          </div>
        ) : (
          <p style={{ fontSize: '12px', color: '#C96A5B' }}>Enter a valid numeric timestamp.</p>
        )}
      </section>

      <section className="panel">
        <div className="panel-top">
          <div>
            <h3>Date → Epoch</h3>
            <p>Pick local date and time.</p>
          </div>
        </div>
        <label className="field-wrap">
          <span className="field-label">Date & Time (Local)</span>
          <input type="datetime-local" value={dateInput} onChange={(e) => setDateInput(e.target.value)} style={inputStyle} />
        </label>
        {parsedDate && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px', fontSize: '12px' }}>
            <div><strong style={{ color: 'var(--text)' }}>Seconds:</strong> <code style={{ color: 'var(--accent)' }}>{Math.floor(parsedDate.getTime() / 1000)}</code></div>
            <div><strong style={{ color: 'var(--text)' }}>Milliseconds:</strong> <code style={{ color: 'var(--accent)' }}>{parsedDate.getTime()}</code></div>
            <div className="inline-actions"><CopyButton value={String(Math.floor(parsedDate.getTime() / 1000))} /></div>
          </div>
        )}
      </section>
    </div>
  )
}

// ==========================================
// GENERATOR 5: REGEX TESTER
// ==========================================
function RegexTester({ kit }) {
  const { Stat } = kit
  const [pattern, setPattern] = useState('\\b[A-Z][a-z]+\\b')
  const [flags, setFlags] = useState({ g: true, i: false, m: false })
  const [sample, setSample] = useState('Wordflow helps Writers, Developers, and Students clean Text fast.')

  const result = useMemo(() => {
    if (!pattern) return { error: null, matches: [], parts: [{ text: sample, match: false }] }
    try {
      const f = Object.entries(flags).filter(([, v]) => v).map(([k]) => k).join('')
      const re = new RegExp(pattern, f)
      const matches = []
      const parts = []
      let lastIdx = 0
      if (flags.g) {
        let m
        while ((m = re.exec(sample)) !== null) {
          if (m[0].length === 0) {
            re.lastIndex++
            continue
          }
          if (m.index > lastIdx) parts.push({ text: sample.slice(lastIdx, m.index), match: false })
          parts.push({ text: m[0], match: true })
          matches.push({ value: m[0], index: m.index })
          lastIdx = m.index + m[0].length
        }
      } else {
        const m = re.exec(sample)
        if (m) {
          if (m.index > 0) parts.push({ text: sample.slice(0, m.index), match: false })
          parts.push({ text: m[0], match: true })
          matches.push({ value: m[0], index: m.index })
          lastIdx = m.index + m[0].length
        }
      }
      if (lastIdx < sample.length) parts.push({ text: sample.slice(lastIdx), match: false })
      return { error: null, matches, parts }
    } catch (e) {
      return { error: e.message, matches: [], parts: [{ text: sample, match: false }] }
    }
  }, [pattern, flags, sample])

  return (
    <div className="workspace-grid two-col">
      <section className="panel">
        <div className="panel-top">
          <div>
            <h3>Pattern & Flags</h3>
            <p>JavaScript (ECMAScript) regex.</p>
          </div>
        </div>
        <label className="field-wrap">
          <span className="field-label">Regular Expression</span>
          <input value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="e.g. \d{4}" style={{ ...inputStyle, fontFamily: 'monospace' }} />
        </label>
        <div style={{ display: 'flex', gap: '8px', margin: '10px 0 14px', flexWrap: 'wrap' }}>
          {[['g', 'Global (g)'], ['i', 'Ignore case (i)'], ['m', 'Multiline (m)']].map(([k, lbl]) => (
            <button key={k} type="button" className={`filter-chip ${flags[k] ? 'selected' : ''}`} onClick={() => setFlags((p) => ({ ...p, [k]: !p[k] }))}>
              {lbl}
            </button>
          ))}
        </div>
        {result.error && <p style={{ fontSize: '12px', color: '#C96A5B', margin: '0 0 10px' }}>Invalid regex: {result.error}</p>}
        <label className="field-wrap">
          <span className="field-label">Test String</span>
          <textarea rows={6} value={sample} onChange={(e) => setSample(e.target.value)} placeholder="Paste sample text here..." />
        </label>
      </section>

      <section className="panel">
        <div className="panel-top">
          <div>
            <h3>Highlighted Matches</h3>
            <p>Updates live as you type.</p>
          </div>
        </div>
        <div className="stats-grid" style={{ marginBottom: '12px' }}>
          <Stat label="Matches found" value={result.matches.length} />
        </div>
        <div style={{ padding: '14px', borderRadius: '10px', border: '1px solid var(--line)', background: 'var(--surface-solid)', fontSize: '13px', lineHeight: '1.7', whiteSpace: 'pre-wrap', minHeight: '90px' }}>
          {result.parts.map((p, i) =>
            p.match ? (
              <mark key={i} style={{ background: 'rgba(78,159,122,0.32)', color: 'var(--text)', borderRadius: '4px', padding: '1px 3px' }}>
                {p.text}
              </mark>
            ) : (
              <span key={i}>{p.text}</span>
            )
          )}
        </div>
        {result.matches.length > 0 && (
          <div style={{ marginTop: '12px', maxHeight: '150px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {result.matches.slice(0, 30).map((m, i) => (
              <div key={i} style={{ fontSize: '11px', color: 'var(--muted)', display: 'flex', justifyContent: 'space-between', padding: '4px 8px', borderRadius: '6px', background: 'var(--surface-2)' }}>
                <code style={{ color: 'var(--text)' }}>{m.value}</code>
                <span>index {m.index}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

// ==========================================
// GENERATOR 6: HASH GENERATOR (SHA-1 / 256 / 384 / 512)
// ==========================================
function HashGenerator({ kit }) {
  const { CopyButton } = kit
  const [text, setText] = useState('Hello, Wordflow!')
  const [upper, setUpper] = useState(false)
  const [hashes, setHashes] = useState({ 'SHA-256': '', 'SHA-512': '', 'SHA-384': '', 'SHA-1': '' })

  useEffect(() => {
    let active = true
    const enc = new TextEncoder().encode(text)
    const algos = ['SHA-256', 'SHA-512', 'SHA-384', 'SHA-1']
    Promise.all(
      algos.map(async (algo) => {
        const buf = await crypto.subtle.digest(algo, enc)
        const hex = Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('')
        return [algo, upper ? hex.toUpperCase() : hex]
      })
    ).then((entries) => {
      if (active) setHashes(Object.fromEntries(entries))
    })
    return () => { active = false }
  }, [text, upper])

  return (
    <div className="workspace-grid two-col">
      <section className="panel">
        <div className="panel-top">
          <div>
            <h3>Input Text</h3>
            <p>Hashed locally via Web Crypto API.</p>
          </div>
        </div>
        <label className="field-wrap">
          <span className="field-label">Text to Hash</span>
          <textarea rows={7} value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text to compute SHA hashes..." />
        </label>
        <label className="check-row" style={{ marginTop: '10px' }}>
          <input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} />
          <span>Uppercase hex output</span>
        </label>
      </section>

      <section className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div className="panel-top">
          <div>
            <h3>Computed Hashes</h3>
            <p>One-way cryptographic digests.</p>
          </div>
        </div>
        {Object.entries(hashes).map(([algo, val]) => (
          <div key={algo} style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--line)', background: 'var(--surface-solid)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <strong style={{ fontSize: '12px', color: 'var(--text)' }}>{algo}</strong>
              {val && <CopyButton value={val} />}
            </div>
            <div style={{ fontFamily: 'monospace', fontSize: '11px', color: 'var(--muted)', wordBreak: 'break-all' }}>{val || '—'}</div>
          </div>
        ))}
      </section>
    </div>
  )
}

export default function GeneratorBody({ ui, kit }) {
  if (ui === 'qrcode') return <QrCodeGenerator kit={kit} />
  if (ui === 'password') return <PasswordGenerator kit={kit} />
  if (ui === 'uuid') return <UuidGenerator kit={kit} />
  if (ui === 'timestamp') return <TimestampConverter kit={kit} />
  if (ui === 'regex') return <RegexTester kit={kit} />
  if (ui === 'hash') return <HashGenerator kit={kit} />
  return null
}