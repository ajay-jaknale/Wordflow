import React, { useEffect, useMemo, useState } from 'react'
import QRCode from 'qrcode'
import ArtfulQRCodeGenerator from './ArtfulQRCodeGenerator'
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
  const [mode, setMode] = useState('classic') // classic | art
  const [type, setType] = useState('url') // url | wifi | vcard | email | sms
  const [text, setText] = useState('https://www.getwordflow.com')
  const [wifi, setWifi] = useState({ ssid: '', password: '', encryption: 'WPA', hidden: false })
  const [vcard, setVcard] = useState({ name: '', phone: '', email: '', org: '', url: '' })
  const [email, setEmail] = useState({ to: '', subject: '', body: '' })
  const [sms, setSms] = useState({ phone: '', message: '' })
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
    if (type === 'vcard') {
      if (!vcard.name.trim() && !vcard.phone.trim() && !vcard.email.trim()) return ''
      return [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${vcard.name.trim()}`,
        vcard.org.trim() ? `ORG:${vcard.org.trim()}` : '',
        vcard.phone.trim() ? `TEL:${vcard.phone.trim()}` : '',
        vcard.email.trim() ? `EMAIL:${vcard.email.trim()}` : '',
        vcard.url.trim() ? `URL:${vcard.url.trim()}` : '',
        'END:VCARD',
      ].filter(Boolean).join('\n')
    }
    if (type === 'email') {
      if (!email.to.trim()) return ''
      const params = new URLSearchParams()
      if (email.subject) params.set('subject', email.subject)
      if (email.body) params.set('body', email.body)
      const q = params.toString()
      return `mailto:${email.to.trim()}${q ? `?${q}` : ''}`
    }
    if (type === 'sms') {
      if (!sms.phone.trim()) return ''
      return `smsto:${sms.phone.trim()}:${sms.message}`
    }
    return text.trim()
  }, [type, text, wifi, vcard, email, sms])

  useEffect(() => {
    let active = true
    if (!payload) { setPngUrl(''); setSvgStr(''); return }
    const opts = { width: size, margin: 2, errorCorrectionLevel: ecLevel, color: { dark: fg, light: bg } }
    QRCode.toDataURL(payload, opts).then((url) => { if (active) setPngUrl(url) }).catch(() => { if (active) setPngUrl('') })
    QRCode.toString(payload, { ...opts, type: 'svg' }).then((svg) => { if (active) setSvgStr(svg) }).catch(() => { if (active) setSvgStr('') })
    return () => { active = false }
  }, [payload, size, ecLevel, fg, bg])

  const getLabel = () => {
    if (type === 'wifi') return `Wi-Fi: ${wifi.ssid}`
    if (type === 'vcard') return `Contact: ${vcard.name || vcard.phone || vcard.email}`
    if (type === 'email') return `Email: ${email.to}`
    if (type === 'sms') return `SMS: ${sms.phone}`
    return payload
  }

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

  const downloadPdf = () => {
    if (!pngUrl) return
    const printWin = window.open('', '_blank')
    if (!printWin) return
    const label = getLabel()
    printWin.document.write(`
      <html>
        <head>
          <title>QR Code — Wordflow</title>
          <style>
            body { font-family: Arial, sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 90vh; margin: 0; padding: 32px; text-align: center; color: #181615; }
            img { width: 280px; height: 280px; object-fit: contain; border: 1px solid #ddd; padding: 14px; border-radius: 12px; }
            p { margin-top: 16px; font-size: 14px; color: #444; word-break: break-all; max-width: 420px; }
          </style>
        </head>
        <body>
          <img src="${pngUrl}" alt="QR Code" />
          <p>${label.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
        </body>
      </html>
    `)
    printWin.document.close()
    printWin.focus()
    setTimeout(() => { printWin.print() }, 400)
  }

  const downloadWord = () => {
    if (!pngUrl) return
    const label = getLabel()
    const html = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
        <head><meta charset="utf-8"><title>QR Code</title></head>
        <body style="font-family: Arial, sans-serif; text-align: center; padding: 40px;">
          <img src="${pngUrl}" width="260" height="260" />
          <p style="font-size: 13px; color: #333; margin-top: 14px;">${label.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
        </body>
      </html>
    `
    const blob = new Blob(['\ufeff', html], { type: 'application/msword' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'wordflow-qrcode.doc'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      {/* Mode switcher */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button
          type="button"
          className={`filter-chip ${mode === 'classic' ? 'selected' : ''}`}
          onClick={() => setMode('classic')}
        >
          Classic QR
        </button>
        <button
          type="button"
          className={`filter-chip ${mode === 'art' ? 'selected' : ''}`}
          onClick={() => setMode('art')}
        >
          Artful QR (Risograph)
        </button>
      </div>
      {mode === 'art' ? (
        <ArtfulQRCodeGenerator />
      ) : (
    <div className="workspace-grid two-col">
      <section className="panel">
        <div className="panel-top"><div><h3>QR Code Content</h3><p>Static codes never expire and stay inside your browser.</p></div></div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
          {[['url', 'Link / Text'], ['wifi', 'Wi-Fi'], ['vcard', 'vCard'], ['email', 'Email'], ['sms', 'SMS']].map(([id, lbl]) => (
              <button key={id} type="button" className={`filter-chip ${type === id ? 'selected' : ''}`} onClick={() => setType(id)}>{lbl}</button>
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
            <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Network Name (SSID)</span><input value={wifi.ssid} onChange={(e) => setWifi((p) => ({ ...p, ssid: e.target.value }))} placeholder="MyHomeWiFi" style={inputStyle} /></label>
            <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Password</span><input value={wifi.password} onChange={(e) => setWifi((p) => ({ ...p, password: e.target.value }))} placeholder="Wi-Fi password" style={inputStyle} /></label>
            <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Encryption</span><select value={wifi.encryption} onChange={(e) => setWifi((p) => ({ ...p, encryption: e.target.value }))}><option value="WPA">WPA / WPA2 / WPA3</option><option value="WEP">WEP</option><option value="nopass">None (Open)</option></select></label>
            <label className="check-row"><input type="checkbox" checked={wifi.hidden} onChange={(e) => setWifi((p) => ({ ...p, hidden: e.target.checked }))} /><span>Hidden network</span></label>
          </div>
        )}

        {type === 'vcard' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Full Name</span><input value={vcard.name} onChange={(e) => setVcard((p) => ({ ...p, name: e.target.value }))} placeholder="Jane Doe" style={inputStyle} /></label>
            <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Phone</span><input value={vcard.phone} onChange={(e) => setVcard((p) => ({ ...p, phone: e.target.value }))} placeholder="+1 555 0100" style={inputStyle} /></label>
            <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Email</span><input value={vcard.email} onChange={(e) => setVcard((p) => ({ ...p, email: e.target.value }))} placeholder="jane@example.com" style={inputStyle} /></label>
            <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Company / Role</span><input value={vcard.org} onChange={(e) => setVcard((p) => ({ ...p, org: e.target.value }))} placeholder="Optional" style={inputStyle} /></label>
            <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Website</span><input value={vcard.url} onChange={(e) => setVcard((p) => ({ ...p, url: e.target.value }))} placeholder="https://..." style={inputStyle} /></label>
          </div>
        )}

        {type === 'email' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Recipient Email</span><input value={email.to} onChange={(e) => setEmail((p) => ({ ...p, to: e.target.value }))} placeholder="hello@example.com" style={inputStyle} /></label>
            <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Subject</span><input value={email.subject} onChange={(e) => setEmail((p) => ({ ...p, subject: e.target.value }))} placeholder="Optional subject" style={inputStyle} /></label>
            <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Message</span><textarea rows={3} value={email.body} onChange={(e) => setEmail((p) => ({ ...p, body: e.target.value }))} placeholder="Optional message..." /></label>
          </div>
        )}

        {type === 'sms' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Phone Number</span><input value={sms.phone} onChange={(e) => setSms((p) => ({ ...p, phone: e.target.value }))} placeholder="+1 555 0100" style={inputStyle} /></label>
            <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Message</span><textarea rows={3} value={sms.message} onChange={(e) => setSms((p) => ({ ...p, message: e.target.value }))} placeholder="Pre-filled SMS text..." /></label>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '14px' }}>
          <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Size ({size}px)</span><select value={size} onChange={(e) => setSize(Number(e.target.value))}><option value={240}>240 × 240</option><option value={320}>320 × 320</option><option value={512}>512 × 512</option><option value={1024}>1024 × 1024</option></select></label>
          <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Error Correction</span><select value={ecLevel} onChange={(e) => setEcLevel(e.target.value)}><option value="L">Low (7%)</option><option value="M">Medium (15%)</option><option value="Q">Quartile (25%)</option><option value="H">High (30%)</option></select></label>
          <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Foreground</span><input type="color" value={fg} onChange={(e) => setFg(e.target.value)} style={{ width: '100%', height: '38px', borderRadius: '8px', border: '1px solid var(--line)', background: 'var(--surface-solid)', cursor: 'pointer', padding: '2px' }} /></label>
          <label className="field-wrap" style={{ marginBottom: 0 }}><span className="field-label">Background</span><input type="color" value={bg} onChange={(e) => setBg(e.target.value)} style={{ width: '100%', height: '38px', borderRadius: '8px', border: '1px solid var(--line)', background: 'var(--surface-solid)', cursor: 'pointer', padding: '2px' }} /></label>
        </div>
      </section>

      <section className="panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
        <div className="panel-top" style={{ width: '100%' }}><div><h3>Live Preview</h3><p>Updates automatically as you type.</p></div></div>
        <div style={{ width: '240px', height: '240px', borderRadius: '14px', border: '1px solid var(--line)', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px' }}>
          {pngUrl ? <img src={pngUrl} alt="Generated QR code" style={{ width: '100%', height: '100%', objectFit: 'contain' }} /> : <span style={{ fontSize: '12px', color: 'var(--muted)', textAlign: 'center' }}>Enter content to generate your QR code</span>}
        </div>
        <div className="inline-actions" style={{ justifyContent: 'center', width: '100%' }}>
          <ActionButton variant="primary" onClick={downloadPng} disabled={!pngUrl}><Download size={15} /> PNG</ActionButton>
          <ActionButton onClick={downloadSvg} disabled={!svgStr}><Download size={15} /> SVG</ActionButton>
          <ActionButton onClick={downloadPdf} disabled={!pngUrl}><Download size={15} /> PDF / Print</ActionButton>
          <ActionButton onClick={downloadWord} disabled={!pngUrl}><Download size={15} /> Word (.doc)</ActionButton>
          {payload && <CopyButton value={payload} />}
        </div>
        <div className="tip-box" style={{ width: '100%' }}><ShieldCheck size={17} /><span>Static QR code: your data is encoded directly in the image and never uploaded.</span></div>
      </section>
    </div>
  )}
    </div>
  )
}


// ==========================================
// GENERATOR 2: PASSWORD GENERATOR
// ==========================================
const PASSPHRASE_WORDS = [
  'amber','anchor','apple','atlas','badge','baker','bench','birch','bloom','breeze','bridge','bright',
  'brook','cabin','candle','cedar','chalk','charm','chess','chord','cliff','cloud','cobalt','comet',
  'coral','craft','crane','crest','crown','delta','drift','ember','fable','falcon','field','flame',
  'flora','forest','frost','garden','glacier','globe','grain','grove','harbor','haven','hazel','horizon',
  'island','ivory','jasper','kernel','lantern','laurel','lemon','light','linen','lotus','maple','meadow',
  'mirror','mist','moss','nebula','noble','north','ocean','olive','onyx','orbit','otter','palace',
  'pebble','petal','piano','pilot','planet','plaza','plume','prism','quartz','quill','raven','ridge',
  'ripple','river','robin','saffron','sage','sail','sand','shadow','shell','silver','slate','solar',
  'spark','spruce','stone','storm','stream','summit','sunset','swift','timber','torch','trail','tulip',
  'valley','velvet','verse','violet','walnut','willow','winter','zenith',
]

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

function makePassphrase(wordCount, sep, capitalize, addNum) {
  const arr = new Uint32Array(wordCount)
  crypto.getRandomValues(arr)
  const words = Array.from(arr, (n) => {
    const w = PASSPHRASE_WORDS[n % PASSPHRASE_WORDS.length]
    return capitalize ? w[0].toUpperCase() + w.slice(1) : w
  })
  if (addNum && words.length > 0) {
    const d = new Uint32Array(1)
    crypto.getRandomValues(d)
    words[d[0] % words.length] += String(d[0] % 10)
  }
  return words.join(sep)
}

function makePin(digits) {
  const arr = new Uint32Array(digits)
  crypto.getRandomValues(arr)
  return Array.from(arr, (n) => n % 10).join('')
}

function formatCrackTime(bits) {
  if (bits < 28) return 'Instant'
  if (bits < 40) return 'Seconds–Minutes'
  if (bits < 55) return 'Days–Months'
  if (bits < 70) return 'Years'
  if (bits < 90) return 'Centuries'
  return 'Millennia+'
}

function PasswordGenerator({ kit }) {
  const { ActionButton, CopyButton, Stat } = kit
  const [mode, setMode] = useState('random') // random | passphrase | pin
  const [length, setLength] = useState(20)
  const [wordCount, setWordCount] = useState(4)
  const [sep, setSep] = useState('-')
  const [capitalize, setCapitalize] = useState(true)
  const [addNum, setAddNum] = useState(true)
  const [pinLen, setPinLen] = useState(6)
  const [opts, setOpts] = useState({ lower: true, upper: true, nums: true, syms: true, noSimilar: false })
  const [password, setPassword] = useState(() => makePassword(20, { lower: true, upper: true, nums: true, syms: true, noSimilar: false }))

  const generate = (m = mode, l = length, o = opts, wc = wordCount, sp = sep, cap = capitalize, an = addNum, pl = pinLen) => {
    if (m === 'passphrase') setPassword(makePassphrase(wc, sp, cap, an))
    else if (m === 'pin') setPassword(makePin(pl))
    else setPassword(makePassword(l, o))
  }

  const poolSize = (opts.lower ? (opts.noSimilar ? 25 : 26) : 0) + (opts.upper ? (opts.noSimilar ? 24 : 26) : 0) + (opts.nums ? (opts.noSimilar ? 8 : 10) : 0) + (opts.syms ? 23 : 0)
  const entropy =
    mode === 'random'
      ? (poolSize > 0 ? Math.round(length * Math.log2(poolSize)) : 0)
      : mode === 'passphrase'
        ? Math.round(wordCount * Math.log2(PASSPHRASE_WORDS.length) + (addNum ? 3.3 : 0))
        : Math.round(pinLen * Math.log2(10))

  const strength =
    entropy >= 90 ? { label: 'Very Strong', color: '#4E9F7A' }
    : entropy >= 65 ? { label: 'Strong', color: '#4E9F7A' }
    : entropy >= 45 ? { label: 'Moderate', color: '#D99B26' }
    : { label: 'Weak', color: '#C96A5B' }

  return (
    <div className="workspace-grid two-col">
      <section className="panel">
        <div className="panel-top"><div><h3>Password Options</h3><p>Generated locally with Web Crypto API.</p></div></div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
          {[['random', 'Random'], ['passphrase', 'Passphrase'], ['pin', 'PIN Code']].map(([id, lbl]) => (
            <button key={id} type="button" className={`filter-chip ${mode === id ? 'selected' : ''}`} onClick={() => { setMode(id); generate(id) }}>{lbl}</button>
          ))}
        </div>

        {mode === 'random' && (
          <>
            <label className="field-wrap">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span className="field-label" style={{ margin: 0 }}>Length</span>
                <strong style={{ fontSize: '13px', color: 'var(--text)' }}>{length} characters</strong>
              </div>
              <input type="range" min={8} max={128} value={length} onChange={(e) => { const n = Number(e.target.value); setLength(n); generate('random', n, opts) }} style={{ width: '100%', accentColor: 'var(--accent)' }} />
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
                  <input type="checkbox" checked={opts[k]} onChange={(e) => { const next = { ...opts, [k]: e.target.checked }; setOpts(next); generate('random', length, next) }} />
                  <span>{lbl}</span>
                </label>
              ))}
            </div>
          </>
        )}

        {mode === 'passphrase' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <label className="field-wrap" style={{ marginBottom: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span className="field-label" style={{ margin: 0 }}>Words</span>
                <strong style={{ fontSize: '13px', color: 'var(--text)' }}>{wordCount} words</strong>
              </div>
              <input type="range" min={3} max={12} value={wordCount} onChange={(e) => { const n = Number(e.target.value); setWordCount(n); generate('passphrase', length, opts, n, sep, capitalize, addNum) }} style={{ width: '100%', accentColor: 'var(--accent)' }} />
            </label>
            <label className="field-wrap" style={{ marginBottom: 0 }}>
              <span className="field-label">Separator</span>
              <select value={sep} onChange={(e) => { setSep(e.target.value); generate('passphrase', length, opts, wordCount, e.target.value, capitalize, addNum) }}>
                <option value="-">Hyphen (-)</option>
                <option value="_">Underscore (_)</option>
                <option value=".">Period (.)</option>
                <option value=" ">Space</option>
              </select>
            </label>
            <label className="check-row"><input type="checkbox" checked={capitalize} onChange={(e) => { setCapitalize(e.target.checked); generate('passphrase', length, opts, wordCount, sep, e.target.checked, addNum) }} /><span>Capitalize words</span></label>
            <label className="check-row"><input type="checkbox" checked={addNum} onChange={(e) => { setAddNum(e.target.checked); generate('passphrase', length, opts, wordCount, sep, capitalize, e.target.checked) }} /><span>Include a random number</span></label>
          </div>
        )}

        {mode === 'pin' && (
          <label className="field-wrap">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span className="field-label" style={{ margin: 0 }}>PIN Digits</span>
              <strong style={{ fontSize: '13px', color: 'var(--text)' }}>{pinLen} digits</strong>
            </div>
            <input type="range" min={4} max={12} value={pinLen} onChange={(e) => { const n = Number(e.target.value); setPinLen(n); generate('pin', length, opts, wordCount, sep, capitalize, addNum, n) }} style={{ width: '100%', accentColor: 'var(--accent)' }} />
          </label>
        )}

        <ActionButton variant="primary" onClick={() => generate()} disabled={mode === 'random' && !poolSize}><RefreshCw size={15} /> Generate new</ActionButton>
      </section>

      <section className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="panel-top"><div><h3>Generated {mode === 'passphrase' ? 'Passphrase' : mode === 'pin' ? 'PIN' : 'Password'}</h3><p>Copy straight into your password manager.</p></div></div>
        <div style={{ padding: '18px', borderRadius: '12px', border: '1px solid var(--line)', background: 'var(--surface-solid)', fontFamily: 'monospace', fontSize: '16px', wordBreak: 'break-all', minHeight: '72px', display: 'flex', alignItems: 'center', color: 'var(--text)' }}>
          {password || 'Select at least one character type.'}
        </div>
        <div className="stats-grid">
          <Stat label="Strength" value={<span style={{ color: strength.color }}>{strength.label}</span>} />
          <Stat label="Entropy" value={`${entropy} bits`} />
          <Stat label="Est. Crack Time" value={formatCrackTime(entropy)} />
        </div>
        <div className="inline-actions">
          <CopyButton value={password} />
          <ActionButton onClick={() => generate()} disabled={mode === 'random' && !poolSize}><RefreshCw size={15} /> Refresh</ActionButton>
        </div>
        <div className="tip-box"><ShieldCheck size={17} /><span>Created on your device with <code>crypto.getRandomValues</code>. Never sent or stored.</span></div>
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
function formatRelative(targetMs, nowMs) {
  const diffSec = Math.round((targetMs - nowMs) / 1000)
  const abs = Math.abs(diffSec)
  const suffix = diffSec < 0 ? 'ago' : 'from now'
  if (abs < 5) return 'just now'
  if (abs < 60) return `${abs} second${abs === 1 ? '' : 's'} ${suffix}`
  const min = Math.round(abs / 60)
  if (min < 60) return `${min} minute${min === 1 ? '' : 's'} ${suffix}`
  const hr = Math.round(min / 60)
  if (hr < 24) return `${hr} hour${hr === 1 ? '' : 's'} ${suffix}`
  const days = Math.round(hr / 24)
  if (days < 365) return `${days} day${days === 1 ? '' : 's'} ${suffix}`
  const yrs = (days / 365).toFixed(1)
  return `${yrs} years ${suffix}`
}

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
    return isNaN(d.getTime()) ? null : { date: d, ms, isMs: Math.abs(num) >= 1e12 }
  }, [epochInput])

  const parsedDate = useMemo(() => {
    if (!dateInput) return null
    const d = new Date(dateInput)
    return isNaN(d.getTime()) ? null : d
  }, [dateInput])

  const setPreset = (mode) => {
    const d = new Date()
    if (mode === 'today') d.setUTCHours(0, 0, 0, 0)
    if (mode === 'yesterday') { d.setUTCDate(d.getUTCDate() - 1); d.setUTCHours(0, 0, 0, 0) }
    if (mode === 'tomorrow') { d.setUTCDate(d.getUTCDate() + 1); d.setUTCHours(0, 0, 0, 0) }
    setEpochInput(String(Math.floor(d.getTime() / 1000)))
  }

  return (
    <div className="workspace-grid two-col">
      <section className="panel full-width">
        <div className="panel-top"><div><h3>Current Unix Time</h3><p>Live ticking epoch time.</p></div></div>
        <div className="stats-grid">
          <Stat label="Seconds (10-digit)" value={Math.floor(nowMs / 1000)} />
          <Stat label="Milliseconds (13-digit)" value={nowMs} />
        </div>
        <div className="inline-actions" style={{ marginTop: '12px' }}>
          <CopyButton value={String(Math.floor(nowMs / 1000))} />
        </div>
      </section>

      <section className="panel">
        <div className="panel-top"><div><h3>Epoch → Date</h3><p>Auto-detects seconds & milliseconds.</p></div></div>
        <label className="field-wrap">
          <span className="field-label">Unix Timestamp</span>
          <input value={epochInput} onChange={(e) => setEpochInput(e.target.value)} placeholder="e.g. 1766248800" style={inputStyle} />
        </label>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', margin: '8px 0 12px' }}>
          {[['now', 'Now'], ['today', 'Start of Today (UTC)'], ['yesterday', 'Yesterday'], ['tomorrow', 'Tomorrow']].map(([id, lbl]) => (
            <button key={id} type="button" className="filter-chip" onClick={() => setPreset(id)}>{lbl}</button>
          ))}
        </div>
        {parsedEpoch ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
            <div><strong style={{ color: 'var(--text)' }}>Relative:</strong> <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{formatRelative(parsedEpoch.ms, nowMs)}</span></div>
            <div><strong style={{ color: 'var(--text)' }}>UTC:</strong> <span style={{ color: 'var(--muted)' }}>{parsedEpoch.date.toUTCString()}</span></div>
            <div><strong style={{ color: 'var(--text)' }}>Local:</strong> <span style={{ color: 'var(--muted)' }}>{parsedEpoch.date.toString()}</span></div>
            <div><strong style={{ color: 'var(--text)' }}>ISO 8601:</strong> <span style={{ color: 'var(--muted)' }}>{parsedEpoch.date.toISOString()}</span></div>
            <div style={{ color: 'var(--muted)', fontSize: '11px' }}>Detected as {parsedEpoch.isMs ? 'milliseconds' : 'seconds'}</div>
          </div>
        ) : (
          <p style={{ fontSize: '12px', color: '#C96A5B' }}>Enter a valid numeric timestamp.</p>
        )}
      </section>

      <section className="panel">
        <div className="panel-top"><div><h3>Date → Epoch</h3><p>Pick local date and time.</p></div></div>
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
const REGEX_PRESETS = [
  ['Email', '[\\w.-]+@[\\w.-]+\\.\\w{2,}'],
  ['URL', 'https?:\\/\\/[^\\s]+'],
  ['IPv4', '\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b'],
  ['Hex Color', '#(?:[0-9a-fA-F]{3}){1,2}\\b'],
  ['Date', '\\b\\d{4}-\\d{2}-\\d{2}\\b'],
]

function RegexTester({ kit }) {
  const { Stat } = kit
  const [pattern, setPattern] = useState('\\b[A-Z][a-z]+\\b')
  const [flags, setFlags] = useState({ g: true, i: false, m: false, s: false })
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
          if (m[0].length === 0) { re.lastIndex++; continue }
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
        <div className="panel-top"><div><h3>Pattern & Flags</h3><p>JavaScript (ECMAScript) regex.</p></div></div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
          {REGEX_PRESETS.map(([lbl, pat]) => (
            <button key={lbl} type="button" className="filter-chip" onClick={() => setPattern(pat)}>{lbl}</button>
          ))}
        </div>
        <label className="field-wrap">
          <span className="field-label">Regular Expression</span>
          <input value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="e.g. \d{4}" style={{ ...inputStyle, fontFamily: 'monospace' }} />
        </label>
        <div style={{ display: 'flex', gap: '8px', margin: '10px 0 14px', flexWrap: 'wrap' }}>
          {[['g', 'Global (g)'], ['i', 'Ignore case (i)'], ['m', 'Multiline (m)'], ['s', 'DotAll (s)']].map(([k, lbl]) => (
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
        <div className="panel-top"><div><h3>Highlighted Matches</h3><p>Updates live as you type.</p></div></div>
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
  const [verify, setVerify] = useState('')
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

  const trimmedVerify = verify.trim().toLowerCase()
  const matchedAlgo = trimmedVerify
    ? Object.entries(hashes).find(([, val]) => val.toLowerCase() === trimmedVerify)?.[0] || null
    : null

  return (
    <div className="workspace-grid two-col">
      <section className="panel">
        <div className="panel-top"><div><h3>Input Text</h3><p>Hashed locally via Web Crypto API.</p></div></div>
        <label className="field-wrap">
          <span className="field-label">Text to Hash</span>
          <textarea rows={7} value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text to compute SHA hashes..." />
        </label>
        <label className="check-row" style={{ marginTop: '10px' }}>
          <input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} />
          <span>Uppercase hex output</span>
        </label>
        <label className="field-wrap" style={{ marginTop: '14px', marginBottom: 0 }}>
          <span className="field-label">Verify / Compare Hash (optional)</span>
          <input value={verify} onChange={(e) => setVerify(e.target.value)} placeholder="Paste expected SHA hash to verify..." style={{ ...inputStyle, fontFamily: 'monospace', fontSize: '12px' }} />
        </label>
        {trimmedVerify && (
          <p style={{ margin: '8px 0 0', fontSize: '12px', fontWeight: 600, color: matchedAlgo ? '#4E9F7A' : '#C96A5B' }}>
            {matchedAlgo ? `Match confirmed (${matchedAlgo})` : 'No match found for this input.'}
          </p>
        )}
      </section>

      <section className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div className="panel-top"><div><h3>Computed Hashes</h3><p>One-way cryptographic digests.</p></div></div>
        {Object.entries(hashes).map(([algo, val]) => (
          <div key={algo} style={{ padding: '10px 12px', borderRadius: '10px', border: `1px solid ${matchedAlgo === algo ? '#4E9F7A' : 'var(--line)'}`, background: 'var(--surface-solid)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <strong style={{ fontSize: '12px', color: matchedAlgo === algo ? '#4E9F7A' : 'var(--text)' }}>{algo}</strong>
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

