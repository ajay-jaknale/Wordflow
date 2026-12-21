import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  RotateCcw, Maximize2, Minimize2, Award, TrendingUp,
  BarChart2, Settings2, X, Check, Share2, Download
} from 'lucide-react';

const WORD_BANK = [
  "quiet", "hands", "settle", "into", "an", "easy", "rhythm", "each", "keystroke", "brings", "you",
  "back", "to", "the", "present", "there", "is", "nowhere", "else", "need", "be", "right", "now",
  "simple", "focus", "calm", "breath", "steady", "motion", "morning", "light", "gentle", "breeze",
  "clear", "thought", "silent", "space", "craft", "design", "write", "words", "flow", "memory",
  "valley", "through", "peaceful", "window", "forest", "stream", "clarity", "letter", "finger",
  "pattern", "smooth", "balance", "moment", "soft", "warm", "paper", "time", "without", "hurry"
];

const QUOTES = [
  "Quiet hands settle into an easy rhythm. Each keystroke brings you back to the present. There is nowhere else you need to be right now.",
  "Quiet mornings invite a slower kind of focus, where every small intention has room to breathe. Let your hands find the rhythm, one key at a time.",
  "Simplicity is about subtracting the obvious and adding the meaningful to create calm focus and effortless clarity.",
  "Good writing is clear thinking made visible through steady rhythm, patience, and deliberate word choice."
];

const CALM_LINES = [
  "Quiet hands settle into an easy rhythm.",
  "Each keystroke brings you back to the present.",
  "There is nowhere else you need to be right now.",
  "Breathe in slowly and let your shoulders drop.",
  "Every word arrives at its own natural pace.",
  "No timers, no rush—just steady, mindful motion."
];

const MT_SOUND_BASE = '/sounds';

// Add or remove Monkeytype sound packs in 1 line each:
const SOUND_PRESETS = [
  { id: 'nk_creams', label: 'NK Creams', folder: 'nk_creams', prefix: '', variants: 3 },
  { id: 'cherrymx_brown', label: 'MX Brown', folder: 'cherrymx_brown', prefix: '', variants: 3 },
  { id: 'cherrymx_blue', label: 'MX Blue', folder: 'cherrymx_blue', prefix: '', variants: 3 },
  { id: 'cherrymx_black', label: 'MX Black', folder: 'cherrymx_black', prefix: '', variants: 3 },
  { id: 'typewriter', label: 'Typewriter', folder: 'typewriter', prefix: '', variants: 3 },
];

const soundBufferCache = {};
const loadingPromises = {};
const lastVariantIndex = {};

function loadPresetBuffers(ctx, preset) {
  if (soundBufferCache[preset.id]) return Promise.resolve(soundBufferCache[preset.id]);
  if (loadingPromises[preset.id]) return loadingPromises[preset.id];

  loadingPromises[preset.id] = Promise.all(
    Array.from({ length: preset.variants }, (_, i) => {
      const fileName = preset.prefix ? `${preset.prefix}_${i + 1}.wav` : `${i + 1}.wav`;
      const url = `${MT_SOUND_BASE}/${preset.folder}/${fileName}`;
      return fetch(url)
        .then(res => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.arrayBuffer();
        })
        .then(arr => ctx.decodeAudioData(arr));
    })
  )
    .then(buffers => {
      soundBufferCache[preset.id] = buffers;
      return buffers;
    })
    .catch(err => {
      delete loadingPromises[preset.id];
      console.warn('Sound load failed:', preset.id, err);
      return null;
    });

  return loadingPromises[preset.id];
}

// Add or remove fonts in 1 line each:
const FONT_PRESETS = [
  { id: 'jetbrains', label: 'JetBrains Mono', family: "'JetBrains Mono', monospace" },
  { id: 'roboto', label: 'Roboto Mono', family: "'Roboto Mono', monospace" },
  { id: 'ibm', label: 'IBM Plex Mono', family: "'IBM Plex Mono', monospace" },
  { id: 'fira', label: 'Fira Code', family: "'Fira Code', monospace" },
  { id: 'source', label: 'Source Code Pro', family: "'Source Code Pro', monospace" },
  { id: 'inconsolata', label: 'Inconsolata', family: "'Inconsolata', monospace" },
  { id: 'dm', label: 'DM Mono', family: "'DM Mono', monospace" },
  { id: 'space', label: 'Space Mono', family: "'Space Mono', monospace" },
  { id: 'courier', label: 'Courier Prime', family: "'Courier Prime', monospace" },
  { id: 'anonymous', label: 'Anonymous Pro', family: "'Anonymous Pro', monospace" },
];

function playKeySound(ctxRef, isError = false, soundType = 'nk_creams') {
  try {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    if (isError) {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(85, now + 0.045);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.048);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
      return;
    }

    const preset = SOUND_PRESETS.find(s => s.id === soundType) || SOUND_PRESETS[0];

    const playFromBuffers = (buffers) => {
      if (!buffers || buffers.length === 0) return;
      let idx = Math.floor(Math.random() * buffers.length);
      if (buffers.length > 1 && idx === lastVariantIndex[preset.id]) {
        idx = (idx + 1) % buffers.length;
      }
      lastVariantIndex[preset.id] = idx;

      const source = ctx.createBufferSource();
      source.buffer = buffers[idx];
      const gain = ctx.createGain();
      gain.gain.value = 0.85;
      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(0);
    };

    if (soundBufferCache[preset.id]) {
      playFromBuffers(soundBufferCache[preset.id]);
    } else {
      loadPresetBuffers(ctx, preset).then(playFromBuffers);
    }
  } catch {}
}

function getTypingRank(wpm) {
  if (wpm >= 110) return { label: 'Master (Top 2%)', isElite: true };
  if (wpm >= 90) return { label: 'Expert (Top 5%)', isElite: true };
  if (wpm >= 75) return { label: 'Pro (Top 12%)', isElite: true };
  if (wpm >= 60) return { label: 'Fast (Top 25%)', isElite: false };
  if (wpm >= 45) return { label: 'Average (Top 50%)', isElite: false };
  return { label: 'Rising', isElite: false };
}

function generateTypingResultCard({
  wpm = 0,
  rawWpm = 0,
  accuracy = 100,
  consistency = 0,
  duration = 60,
  correctChars = 0,
  typos = 0,
  missedChars = 0,
  wpmHistory = [], // array of WPM numbers sampled per second
  modeLabel = 'Standard',
  metaLabel = '60s · English (Normal) · Standard',
  isPersonalBest = false,
}) {
  const W = 1200;
  const H = 900;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const FONT_SANS = 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  const AMBER = '#f59e0b';
  const WHITE = '#f3f4f6';
  const MUTED = '#8b92a5';
  const SUBTLE = '#646b7d';

  const drawRoundedRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  // 1. Outer Obsidian Background
  ctx.fillStyle = '#0b0d12';
  ctx.fillRect(0, 0, W, H);

  // Subtle ambient radial glow behind hero WPM
  const bgGlow = ctx.createRadialGradient(W / 2, 260, 40, W / 2, 260, 520);
  bgGlow.addColorStop(0, 'rgba(245, 158, 11, 0.06)');
  bgGlow.addColorStop(1, 'rgba(11, 13, 18, 0)');
  ctx.fillStyle = bgGlow;
  ctx.fillRect(0, 0, W, H);

  // 2. Main Inner Card Container
  const cardX = 48;
  const cardY = 36;
  const cardW = W - 96;
  const cardH = H - 72;
  drawRoundedRect(cardX, cardY, cardW, cardH, 22);
  ctx.fillStyle = '#11141b';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 3. Top Header Row
  const headerY = cardY + 46;

  // Left: Personal Best badge (or subtle Completed pill if not PB)
  if (isPersonalBest) {
    ctx.save();
    ctx.shadowColor = 'rgba(245, 158, 11, 0.35)';
    ctx.shadowBlur = 16;
    drawRoundedRect(cardX + 34, headerY - 18, 212, 34, 8);
    ctx.fillStyle = AMBER;
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#111318';
    ctx.font = `700 13px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('NEW PERSONAL BEST ★', cardX + 34 + 106, headerY - 1);
  } else {
    drawRoundedRect(cardX + 34, headerY - 18, 168, 34, 8);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = MUTED;
    ctx.font = `600 12px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TYPING RESULT', cardX + 34 + 84, headerY - 1);
  }

  // Center: Mode Metadata
  ctx.fillStyle = MUTED;
  ctx.font = `500 15px ${FONT_SANS}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(metaLabel, W / 2, headerY - 1);

  // Right: Timestamp
  ctx.fillStyle = MUTED;
  ctx.font = `500 15px ${FONT_SANS}`;
  ctx.textAlign = 'right';
  ctx.fillText('Just Now', cardX + cardW - 34, headerY - 1);

  // Header Divider
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cardX + 34, cardY + 84);
  ctx.lineTo(cardX + cardW - 34, cardY + 84);
  ctx.stroke();

  const FONT_MONO = '"JetBrains Mono", ui-monospace, monospace';

  // 4. Hero WPM Section
  const wpmStr = String(Math.round(wpm));
  ctx.font = `700 132px ${FONT_MONO}`;
  const numWidth = ctx.measureText(wpmStr).width;
  ctx.font = `700 42px ${FONT_MONO}`;
  const unitWidth = ctx.measureText(' WPM').width;
  const totalHeroW = numWidth + unitWidth;
  const heroStartX = (W - totalHeroW) / 2;
  const heroBaselineY = 264;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = AMBER;
  ctx.font = `700 132px ${FONT_MONO}`;
  ctx.fillText(wpmStr, heroStartX, heroBaselineY);

  ctx.font = `700 42px ${FONT_MONO}`;
  ctx.fillText(' WPM', heroStartX + numWidth + 6, heroBaselineY - 2);


  // WORDS PER MINUTE subtitle
  ctx.textAlign = 'center';
  ctx.fillStyle = MUTED;
  ctx.font = `600 15px ${FONT_SANS}`;
  ctx.fillText('W O R D S   P E R   M I N U T E', W / 2, 298);

  // RAW WPM subtitle
  ctx.fillStyle = '#c49b56';
  ctx.font = `600 18px ${FONT_SANS}`;
  ctx.fillText(`RAW WPM: ${Math.round(rawWpm || wpm)}`, W / 2, 342);

  // 5. Speed Graph with X & Y Axes
  const gx = cardX + 94;
  const gy = 388;
  const gw = cardW - 140;
  const gh = 114;

  const samples = wpmHistory.length >= 2 ? wpmHistory : [0, wpm, wpm];
  const rawMax = Math.max(...samples, wpm, 40);
  const yMax = Math.ceil(rawMax / 40) * 40; // Clean 40-step ceiling (e.g., 120, 160, 200)
  const ySteps = 4;

  // Horizontal grid lines + Y-axis numbers
  ctx.font = `500 12px ${FONT_SANS}`;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= ySteps; i++) {
    const val = Math.round((yMax / ySteps) * i);
    const yPos = gy + gh - (gh / ySteps) * i;

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gx, yPos);
    ctx.lineTo(gx + gw, yPos);
    ctx.stroke();

    ctx.fillStyle = SUBTLE;
    ctx.fillText(String(val), gx - 12, yPos);
  }

  // Rotated Y-axis label: SPEED (WPM)
  ctx.save();
  ctx.translate(cardX + 44, gy + gh / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = SUBTLE;
  ctx.font = `600 11px ${FONT_SANS}`;
  ctx.fillText('SPEED (WPM)', 0, 0);
  ctx.restore();

  // X-axis tick labels (0s ... duration)
  const xTicks = 4;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.font = `500 12px ${FONT_SANS}`;
  ctx.fillStyle = SUBTLE;
  for (let i = 0; i <= xTicks; i++) {
    const sec = Math.round((duration / xTicks) * i);
    const xPos = gx + (gw / xTicks) * i;
    ctx.fillText(`${sec}s`, xPos, gy + gh + 10);
  }

  // X-axis title: TIME (SECONDS)
  ctx.font = `600 11px ${FONT_SANS}`;
  ctx.fillText('TIME (SECONDS)', gx + gw / 2, gy + gh + 30);

  // Dashed average WPM reference line
  const avgY = gy + gh - (Math.min(wpm, yMax) / yMax) * gh;
  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(gx, avgY);
  ctx.lineTo(gx + gw, avgY);
  ctx.stroke();
  ctx.restore();

  // Build curve coordinates (downsample cleanly to ~13 points so dots stay uncluttered)
  const maxDots = 13;
  const step = Math.max(1, Math.floor((samples.length - 1) / (maxDots - 1)));
  const points = [];
  for (let i = 0; i < samples.length; i += step) {
    points.push({
      x: gx + (i / Math.max(1, samples.length - 1)) * gw,
      y: gy + gh - (Math.min(samples[i], yMax) / yMax) * gh,
    });
  }
  const lastIdx = samples.length - 1;
  if (points[points.length - 1].x < gx + gw - 1) {
    points.push({
      x: gx + gw,
      y: gy + gh - (Math.min(samples[lastIdx], yMax) / yMax) * gh,
    });
  }

  const traceSmoothCurve = () => {
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const midX = (p0.x + p1.x) / 2;
      const midY = (p0.y + p1.y) / 2;
      ctx.quadraticCurveTo(p0.x, p0.y, midX, midY);
    }
    const last = points[points.length - 1];
    ctx.lineTo(last.x, last.y);
  };

  // Gradient area under curve
  ctx.beginPath();
  traceSmoothCurve();
  ctx.lineTo(gx + gw, gy + gh);
  ctx.lineTo(gx, gy + gh);
  ctx.closePath();
  const areaGrad = ctx.createLinearGradient(0, gy, 0, gy + gh);
  areaGrad.addColorStop(0, 'rgba(245, 158, 11, 0.24)');
  areaGrad.addColorStop(1, 'rgba(245, 158, 11, 0.0)');
  ctx.fillStyle = areaGrad;
  ctx.fill();

  // Amber curve stroke
  ctx.beginPath();
  traceSmoothCurve();
  ctx.strokeStyle = AMBER;
  ctx.lineWidth = 2.8;
  ctx.stroke();

  // Dots along curve
  points.forEach((pt) => {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = AMBER;
    ctx.fill();
  });

  // 6. Six-Tile Metric Grid (2 rows × 3 columns)
  const rank = getTypingRank(wpm);
  const tiles = [
    { label: 'ACCURACY', value: `${Number(accuracy).toFixed(1)}%`, accent: true },
    { label: 'CONSISTENCY', value: `${Number(consistency).toFixed(1)}%`, accent: false },
    { label: 'TIME', value: `${Number(duration).toFixed(1)}s`, accent: false },
    {
      label: 'KEYSTROKES',
      value: `${correctChars} / ${typos} / ${missedChars}`,
      sub: 'correct / typos / missed',
      accent: false,
    },
    { label: 'RANK / TIER', value: rank.label, accent: true, star: rank.isElite },
    { label: 'TEST MODE', value: modeLabel, accent: false },
  ];

  const gridX = cardX + 34;
  const gridY = 568;
  const colGap = 20;
  const rowGap = 18;
  const tileW = (cardW - 68 - colGap * 2) / 3;
  const tileH = 88;

  tiles.forEach((tile, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const tx = gridX + col * (tileW + colGap);
    const ty = gridY + row * (tileH + rowGap);

    drawRoundedRect(tx, ty, tileW, tileH, 12);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.022)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Tile label + arrow
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = MUTED;
    ctx.font = `600 12px ${FONT_SANS}`;
    ctx.fillText(`${tile.label}  →`, tx + 20, ty + 18);

    // Optional star in top-right (Rank tile)
    if (tile.star) {
      ctx.textAlign = 'right';
      ctx.fillStyle = AMBER;
      ctx.font = `700 16px ${FONT_SANS}`;
      ctx.fillText('★', tx + tileW - 20, ty + 16);
    }

    // Tile value
    ctx.textAlign = 'left';
    ctx.fillStyle = tile.accent ? AMBER : WHITE;
    ctx.font = `700 24px ${FONT_SANS}`;
    ctx.fillText(tile.value, tx + 20, ty + 46);

    // Optional inline caption (Keystrokes tile)
    if (tile.sub) {
      const valW = ctx.measureText(tile.value).width;
      ctx.fillStyle = SUBTLE;
      ctx.font = `500 12px ${FONT_SANS}`;
      ctx.fillText(tile.sub, tx + 20 + valW + 12, ty + 54);
    }
  });

  // 7. Footer Bar
  const footerY = cardY + cardH - 42;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cardX + 34, footerY - 26);
  ctx.lineTo(cardX + cardW - 34, footerY - 26);
  ctx.stroke();

  // Left: Brand + URL
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = WHITE;
  ctx.font = `700 15px ${FONT_SANS}`;
  const brandText = 'Wordflow Typing Test';
  ctx.fillText(brandText, cardX + 34, footerY);

  const brandW = ctx.measureText(brandText).width;
  ctx.fillStyle = MUTED;
  ctx.font = `500 15px ${FONT_SANS}`;
  ctx.fillText('  ·  getwordflow.com/typing-test', cardX + 34 + brandW, footerY);

  // Right: Verified pill
  const pillW = 248;
  const pillH = 28;
  const pillX = cardX + cardW - 34 - pillW;
  drawRoundedRect(pillX, footerY - pillH / 2, pillW, pillH, 6);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = MUTED;
  ctx.font = `600 11px ${FONT_SANS}`;
  ctx.fillText('SHAREABLE RESULT CARD · VERIFIED', pillX + pillW / 2, footerY + 0.5);

  return canvas;
}


export default function TypingTest({ isSettingsOpen, onToggleSettings, onCloseSettings }) {
  const [category, setCategory] = useState('words'); // 'words' | 'quotes' | 'calm'
  const [duration, setDuration] = useState(30); // 15 | 30 | 60 | 0 (0 = ∞ zen mode)
  const [customText, setCustomText] = useState(() => localStorage.getItem('wf-custom-text') || '');
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Modular Typing Environment Settings (persisted in localStorage)
  const [soundOn, setSoundOn] = useState(() => localStorage.getItem('wf-sound-on') !== 'false');
  const [soundType, setSoundType] = useState(() => localStorage.getItem('wf-sound-type') || 'nk_creams');
  const [fontFamilyId, setFontFamilyId] = useState(() => localStorage.getItem('wf-font-family') || 'jetbrains');
  const activeFontFamily = (FONT_PRESETS.find(f => f.id === fontFamilyId) || FONT_PRESETS[0]).family;
  const [caretStyle, setCaretStyle] = useState(() => localStorage.getItem('wf-caret-style') || 'line');
  const [fontSize, setFontSize] = useState(() => localStorage.getItem('wf-type-size') || 'medium'); // 'small' | 'medium' | 'large'
  const [includeCaps, setIncludeCaps] = useState(() => localStorage.getItem('wf-mod-caps') === 'true');
  const [includeNumbers, setIncludeNumbers] = useState(() => localStorage.getItem('wf-mod-numbers') === 'true');
  const [includePunctuation, setIncludePunctuation] = useState(() => localStorage.getItem('wf-mod-punct') === 'true');

  const [targetText, setTargetText] = useState('');
  const [typed, setTyped] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'running' | 'finished'
  const [elapsed, setElapsed] = useState(0);
  const [wpmTimeline, setWpmTimeline] = useState([]);
  const [caretPos, setCaretPos] = useState({ left: 0, top: 0, height: 30 });
  const [lineOffset, setLineOffset] = useState(0);

  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const textBoxRef = useRef(null);
  const activeCharRef = useRef(null);
  const audioCtxRef = useRef(null);
  const startTimeRef = useRef(null);
  const lastKeyTimeRef = useRef(null);
  const tabPressedAtRef = useRef(0);
  const [tabArmed, setTabArmed] = useState(false);

  const [textTransitionKey, setTextTransitionKey] = useState(0);
  const pillBarRef = useRef(null);
  const catBtnRefs = useRef({});
  const durBtnRefs = useRef({});
  const [catGlider, setCatGlider] = useState({ left: 0, width: 0, ready: false });
  const [durGlider, setDurGlider] = useState({ left: 0, width: 0, ready: false });

  useEffect(() => {
    const pageTitle = 'Typing Test — Free Minimalist WPM & Accuracy Test | GetWordflow';
    document.title = pageTitle;
    const id = requestAnimationFrame(() => {
      document.title = pageTitle;
    });

    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute(
        'content',
        'Test and improve your typing speed (WPM) and accuracy with customizable themes, mechanical keyboard switch sounds, and calm practice mode.'
      );
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', 'https://www.getwordflow.com/typing-test');

    return () => cancelAnimationFrame(id);
  }, []);

 useEffect(() => {
    const updateGliders = () => {
      const bar = pillBarRef.current;
      const catEl = catBtnRefs.current[category];
      const durEl = durBtnRefs.current[duration];
      if (bar && catEl) {
        setCatGlider({ left: catEl.offsetLeft, width: catEl.offsetWidth, ready: true });
      }
      if (bar && durEl) {
        setDurGlider({ left: durEl.offsetLeft, width: durEl.offsetWidth, ready: true });
      }
    };

    updateGliders();
    const rafId = requestAnimationFrame(updateGliders);

    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) updateGliders();
      });
    }

    const observer = new ResizeObserver(updateGliders);
    if (pillBarRef.current) observer.observe(pillBarRef.current);

    window.addEventListener('resize', updateGliders);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', updateGliders);
    };
  }, [category, duration, fontSize]);

  const bigramStatsRef = useRef(() => {
    try {
      return JSON.parse(localStorage.getItem('wf-bigram-stats') || '{}');
    } catch {
      return {};
    }
  });

  if (typeof bigramStatsRef.current === 'function') {
    bigramStatsRef.current = bigramStatsRef.current();
  }

  const getSlowestBigrams = useCallback(() => {
    return Object.entries(bigramStatsRef.current || {})
      .filter(([, data]) => data.count >= 3)
      .map(([pair, data]) => ({ pair, avg: Math.round(data.total / data.count) }))
      .sort((a, b) => b.avg - a.avg)
      .slice(0, 3);
  }, []);

  const generateText = useCallback((selectedCategory = category) => {
    let baseWords = [];

    if (selectedCategory === 'custom') {
      const cleaned = (customText || '').trim().replace(/\s+/g, ' ');
      return cleaned || 'Paste your own text using the custom button to practice any paragraph, quote, or script.';
    }
    if (selectedCategory === 'quotes') {
      baseWords = QUOTES[Math.floor(Math.random() * QUOTES.length)].split(' ');
    } else if (selectedCategory === 'calm') {
      const shuffled = [...CALM_LINES].sort(() => Math.random() - 0.5);
      baseWords = shuffled.slice(0, 4).join(' ').split(' ');
    } else {
      const slowPairs = getSlowestBigrams().map(b => b.pair);
      let pool = [...WORD_BANK];
      if (slowPairs.length > 0) {
        const targeted = WORD_BANK.filter(w => slowPairs.some(pair => w.includes(pair)));
        if (targeted.length > 0) pool = [...targeted, ...WORD_BANK];
      }
      for (let i = 0; i < 45; i++) {
        baseWords.push(pool[Math.floor(Math.random() * pool.length)]);
      }
    }

    const PUNCT_MARKS = [',', '.', ';', ':', '?', '!', '-'];

    const transformed = baseWords.map((rawWord, idx) => {
      // Strip existing punctuation in words mode if punctuation toggle is off
      let word = (!includePunctuation && selectedCategory === 'words')
        ? rawWord.replace(/[.,;:?!-]/g, '')
        : rawWord;

      // 1. Mix in realistic numbers (~18% of tokens)
      if (includeNumbers && idx > 0 && Math.random() < 0.18) {
        const numSamples = [
          String(Math.floor(Math.random() * 90) + 10),
          String(Math.floor(Math.random() * 900) + 100),
          String(2020 + Math.floor(Math.random() * 7)),
        ];
        word = numSamples[Math.floor(Math.random() * numSamples.length)];
      } else if (includeCaps) {
        // 2. Mix in Title Case (~35%) and occasional ALL-CAPS acronyms (~8%)
        const r = Math.random();
        if (r < 0.08 && word.length <= 4) {
          word = word.toUpperCase();
        } else if (r < 0.42 || idx === 0) {
          word = word.charAt(0).toUpperCase() + word.slice(1);
        }
      }

      // 3. Mix in everyday punctuation (~24% of words)
      if (includePunctuation && !/[.,;:?!-]$/.test(word) && Math.random() < 0.24) {
        const mark = PUNCT_MARKS[Math.floor(Math.random() * PUNCT_MARKS.length)];
        word = mark === '-' ? `${word} -` : `${word}${mark}`;
      }

      return word;
    });

    return transformed.join(' ');
  }, [category, getSlowestBigrams, includeCaps, includeNumbers, includePunctuation, customText]);


  const resetTest = useCallback((nextCategory = category) => {
    setTargetText(generateText(nextCategory));
    setTextTransitionKey(k => k + 1);
    setTyped('');
    setLineOffset(0);
    setStatus('idle');
    setElapsed(0);
    setWpmTimeline([]);
    startTimeRef.current = null;
    lastKeyTimeRef.current = null;
    setTimeout(() => {
      if (!isSettingsOpen) inputRef.current?.focus();
    }, 10);
  }, [generateText, category, isSettingsOpen]);

  const handleSelectCategory = (nextCat) => {
    setCategory(nextCat);
    if (nextCat === 'calm') {
      setDuration(0);
    } else if (nextCat === 'custom') {
      setDuration(0);
      if (!customText.trim()) setShowCustomModal(true);
    } else if (duration === 0) {
      setDuration(30);
    }
  };


  useEffect(() => {
    resetTest(category);
  }, [category, duration, resetTest]);

  // Smooth gliding caret positioning
   useEffect(() => {
    const el = activeCharRef.current;
    if (!el) return;

    const lineHeight = parseFloat(getComputedStyle(el).lineHeight) || (el.offsetHeight * 1.6) || 48;
    const currentLine = Math.floor((el.offsetTop + 4) / lineHeight);
    const nextOffset = currentLine >= 2 ? (currentLine - 1) * lineHeight : 0;

    setLineOffset(nextOffset);
    setCaretPos({
      left: el.offsetLeft,
      top: el.offsetTop + 3,
      height: Math.max(el.offsetHeight - 6, 24),
    });
  }, [typed, targetText, status, fontSize, textTransitionKey]);

  // Silent background timer (no ticking numbers shown during typing)
  useEffect(() => {
    if (status !== 'running') return;
    const interval = setInterval(() => {
      const sec = (Date.now() - startTimeRef.current) / 1000;
      setElapsed(sec);

      const wholeSec = Math.floor(sec);
      if (wholeSec > 0) {
        setWpmTimeline(prev => {
          if (prev.some(p => p.sec === wholeSec)) return prev;
          const correctChars = typed.split('').filter((ch, i) => ch === targetText[i]).length;
          const currentWpm = Math.round((correctChars / 5) / (sec / 60));
          return [...prev, { sec: wholeSec, wpm: currentWpm }];
        });
      }

      if (duration > 0 && sec >= duration) {
        setStatus('finished');
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [status, duration, typed, targetText]);

  const handleKeyDown = (e) => {
    if (isSettingsOpen) return;

    // Require Tab followed by Enter (within 1.5s) to restart
    if (e.key === 'Tab') {
      e.preventDefault();
      tabPressedAtRef.current = Date.now();
      setTabArmed(true);
      setTimeout(() => {
        if (Date.now() - tabPressedAtRef.current >= 1450) {
          setTabArmed(false);
        }
      }, 1500);
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const isTabCombo = Date.now() - tabPressedAtRef.current < 1500;
      if (isTabCombo) {
        tabPressedAtRef.current = 0;
        setTabArmed(false);
        resetTest();
      } else if (duration === 0 && typed.length > 0 && status === 'running') {
        setElapsed((Date.now() - startTimeRef.current) / 1000);
        setStatus('finished');
      }
      return;
    }

    if (status === 'finished') return;

    if (e.key === 'Backspace') {
      setTyped(prev => prev.slice(0, -1));
      if (soundOn) playKeySound(audioCtxRef, false, soundType);
      return;
    }

    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      const now = performance.now();

      if (status === 'idle') {
        setStatus('running');
        startTimeRef.current = Date.now();
      }

      const nextIndex = typed.length;
      const expectedChar = targetText[nextIndex];
      const isCorrect = e.key === expectedChar;

      if (soundOn) playKeySound(audioCtxRef, !isCorrect, soundType);

      if (lastKeyTimeRef.current && nextIndex > 0 && isCorrect) {
        const delta = now - lastKeyTimeRef.current;
        const prevChar = targetText[nextIndex - 1];
        if (/[a-z]/i.test(prevChar) && /[a-z]/i.test(e.key) && delta < 1200) {
          const pair = (prevChar + e.key).toLowerCase();
          const current = bigramStatsRef.current[pair] || { total: 0, count: 0 };
          bigramStatsRef.current[pair] = { total: current.total + delta, count: current.count + 1 };
          localStorage.setItem('wf-bigram-stats', JSON.stringify(bigramStatsRef.current));
        }
      }
      lastKeyTimeRef.current = now;

      const nextTyped = typed + e.key;
      setTyped(nextTyped);

      // Append fresh words seamlessly if user reaches end before timed test finishes
      if (duration > 0 && nextTyped.length > targetText.length - 90) {
        setTargetText(prev => prev + ' ' + generateText(category));
      } else if (duration === 0 && nextTyped.length >= targetText.length) {
        setTargetText(prev => prev + ' ' + generateText(category));
      }
    }
  };

  const results = useMemo(() => {
    const activeSeconds = duration > 0 ? duration : Math.max(elapsed, 1);
    const mins = Math.max(activeSeconds / 60, 0.02);
    let correct = 0;
    let errors = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === targetText[i]) correct++;
      else errors++;
    }
    const wpm = Math.round((correct / 5) / mins);
    const rawWpm = Math.round((typed.length / 5) / mins);
    const accuracy = typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100;

    // Consistency % from WPM timeline variance (higher = steadier rhythm)
    let consistency = 100;
    if (wpmTimeline.length >= 2) {
      const vals = wpmTimeline.map(p => p.wpm);
      const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
      if (mean > 0) {
        const variance = vals.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / vals.length;
        const cv = Math.sqrt(variance) / mean;
        consistency = Math.max(0, Math.min(100, Math.round(100 - cv * 100)));
      }
    }

    const prevBest = Number(localStorage.getItem('wf-type-pb') || 0);
    const prevLast = Number(localStorage.getItem('wf-type-last') || wpm);
    const personalBest = status === 'finished' ? Math.max(prevBest, wpm) : prevBest;

    return {
      wpm,
      rawWpm,
      accuracy,
      consistency,
      correct,
      errors,
      personalBest,
      diffFromLast: wpm - prevLast,
      activeSeconds: Math.round(activeSeconds),
      slowBigrams: getSlowestBigrams(),
    };
  }, [status, typed, targetText, duration, elapsed, wpmTimeline, getSlowestBigrams]);

  // Persist PB & last WPM only once when a test finishes
  useEffect(() => {
    if (status === 'finished' && results.wpm > 0) {
      const prevBest = Number(localStorage.getItem('wf-type-pb') || 0);
      localStorage.setItem('wf-type-pb', String(Math.max(prevBest, results.wpm)));
      localStorage.setItem('wf-type-last', String(results.wpm));
    }
  }, [status]);


  const [hoverPoint, setHoverPoint] = useState(null);
  const chartBoxRef = useRef(null);

  const chartData = useMemo(() => {
    const timeline = wpmTimeline.length >= 2
      ? wpmTimeline
      : [
          { sec: 1, wpm: Math.max(results.wpm - 6, 10) },
          { sec: Math.round(results.activeSeconds * 0.5), wpm: results.wpm },
          { sec: results.activeSeconds, wpm: results.wpm },
        ];

    const maxWpm = Math.max(...timeline.map(p => p.wpm), 100);
    const points = timeline.map((pt, idx) => {
      const ratioX = idx / Math.max(timeline.length - 1, 1);
      const x = ratioX * 500;
      const y = 120 - Math.min(105, (pt.wpm / maxWpm) * 100);
      return {
        x,
        y,
        percentX: ratioX * 100,
        percentY: (y / 130) * 100,
        sec: pt.sec,
        wpm: pt.wpm,
      };
    });

    const linePath = points
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
      .join(' ');

    return { points, linePath };
  }, [wpmTimeline, results.wpm, results.activeSeconds]);

  const handleChartMouseMove = (e) => {
    const box = chartBoxRef.current;
    if (!box || chartData.points.length === 0) return;
    const rect = box.getBoundingClientRect();
    const relX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const ratio = relX / rect.width;
    const idx = Math.round(ratio * (chartData.points.length - 1));
    setHoverPoint(chartData.points[idx]);
  }; 

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  const [shareStatus, setShareStatus] = useState('');

  const getCardCanvas = () => {
    const modeLabel = category.charAt(0).toUpperCase() + category.slice(1);
    const timeLabel = duration > 0 ? `${duration}s` : `${results.activeSeconds}s (Zen)`;
    const modifiers = [
      includeCaps && 'Caps',
      includeNumbers && 'Numbers',
      includePunctuation && 'Punctuation',
    ].filter(Boolean);
    const metaLabel = `${timeLabel} · ${modeLabel}${modifiers.length ? ` · ${modifiers.join(' + ')}` : ''}`;

    return generateTypingResultCard({
      wpm: results.wpm,
      rawWpm: results.rawWpm,
      accuracy: results.accuracy,
      consistency: results.consistency,
      duration: results.activeSeconds,
      correctChars: results.correct,
      typos: results.errors,
      missedChars: 0,
      wpmHistory: wpmTimeline.map(p => p.wpm),
      modeLabel,
      metaLabel,
      isPersonalBest: results.wpm > 0 && results.wpm >= results.personalBest,
    });
  };

  const handleShareResult = async () => {
    const canvas = getCardCanvas();
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], `wordflow-${results.wpm}wpm.png`, { type: 'image/png' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            title: `Wordflow Typing Test — ${results.wpm} WPM`,
            text: `I just typed ${results.wpm} WPM (${results.accuracy}% accuracy) on Wordflow!`,
            files: [file],
          });
          return;
        } catch {
          return;
        }
      }

      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        setShareStatus('Copied card!');
        setTimeout(() => setShareStatus(''), 2500);
      } catch {
        const link = document.createElement('a');
        link.download = `wordflow-${results.wpm}wpm.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        setShareStatus('Downloaded PNG!');
        setTimeout(() => setShareStatus(''), 2500);
      }
    }, 'image/png');
  };

  const handleDownloadCard = () => {
    const canvas = getCardCanvas();
    const link = document.createElement('a');
    link.download = `wordflow-${results.wpm}wpm.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div
      ref={containerRef}
      onClick={() => status !== 'finished' && !isSettingsOpen && inputRef.current?.focus()}
      className={`wf-typing-stage ${isFullscreen ? 'is-fullscreen' : ''}`}
    >
      <input
        ref={inputRef}
        type="text"
        value=""
        onChange={() => {}}
        onKeyDown={handleKeyDown}
        className="wf-hidden-input"
        aria-label="Typing input"
        autoFocus
      />

      {/* Modular Typing Environment Settings Drawer (Opened from topbar gear icon) */}
      <aside
        className={`wf-settings-drawer ${isSettingsOpen ? 'is-open' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="wf-drawer-head">
          <h3>Typing Settings</h3>
          <button
            type="button"
            onClick={() => { onCloseSettings(); inputRef.current?.focus(); }}
            aria-label="Close typing settings"
          >
            <X size={18} />
          </button>
        </div>

        <div className="wf-drawer-body">
          <div className="wf-setting-group">
            <span className="wf-group-label">Text Content &amp; Symbols</span>

            <div
              className="wf-toggle-row"
              onClick={() => {
                const next = !includeCaps;
                setIncludeCaps(next);
                localStorage.setItem('wf-mod-caps', String(next));
              }}
            >
              <div>
                <h4>Capital Letters</h4>
                <p>Mix Title Case &amp; uppercase words</p>
              </div>
              <div className={`wf-switch ${includeCaps ? 'on' : ''}`} />
            </div>

            <div
              className="wf-toggle-row"
              onClick={() => {
                const next = !includeNumbers;
                setIncludeNumbers(next);
                localStorage.setItem('wf-mod-numbers', String(next));
              }}
            >
              <div>
                <h4>Numbers</h4>
                <p>Mix digits &amp; multi-digit numbers</p>
              </div>
              <div className={`wf-switch ${includeNumbers ? 'on' : ''}`} />
            </div>

            <div
              className="wf-toggle-row"
              onClick={() => {
                const next = !includePunctuation;
                setIncludePunctuation(next);
                localStorage.setItem('wf-mod-punct', String(next));
              }}
            >
              <div>
                <h4>Punctuation &amp; Symbols</h4>
                <p>Commas, semicolons, colons, periods &amp; more</p>
              </div>
              <div className={`wf-switch ${includePunctuation ? 'on' : ''}`} />
            </div>
          </div>
          <div className="wf-setting-group">
            <span className="wf-group-label">Sound & Feedback</span>
            <div
              className="wf-toggle-row"
              onClick={() => {
                const next = !soundOn;
                setSoundOn(next);
                localStorage.setItem('wf-sound-on', String(next));
              }}
            >
              <div>
                <h4>Keystroke Sounds</h4>
                <p>Subtle mechanical click on keypress</p>
              </div>
              <div className={`wf-switch ${soundOn ? 'on' : ''}`} />
            </div>

            {soundOn && (
           <div className="wf-chip-grid">
             {SOUND_PRESETS.map(s => (
               <button
                 type="button"
                 key={s.id}
                 className={soundType === s.id ? 'active' : ''}
                 onClick={() => {
                   setSoundType(s.id);
                   localStorage.setItem('wf-sound-type', s.id);
                   playKeySound(audioCtxRef, false, s.id);
                 }}
               >
                 {s.label}
               </button>
             ))}
           </div>
         )}

          </div>
          <div className="wf-setting-group">
            <span className="wf-group-label">Caret & Typography</span>
            <div className="wf-choice-block">
              <h4>Caret Style</h4>
              <div className="wf-seg-control">
                {['line', 'block', 'underline'].map(style => (
                  <button
                    type="button"
                    key={style}
                    className={caretStyle === style ? 'active' : ''}
                    onClick={() => { setCaretStyle(style); localStorage.setItem('wf-caret-style', style); }}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <div className="wf-choice-block">
              <h4>Text Size</h4>
                <div className="wf-seg-control">
                 {['small', 'medium', 'large'].map(sz => (
                  <button
                    type="button"
                    key={sz}
                    className={fontSize === sz ? 'active' : ''}
                    onClick={() => { setFontSize(sz); localStorage.setItem('wf-type-size', sz); }}
                  >
                    {sz}
                  </button>
                 ))}
                </div>
              <div className="wf-choice-block">
                <h4>Font Family</h4>
                <div className="wf-font-grid">
                  {FONT_PRESETS.map(f => (
                    <button
                      type="button"
                      key={f.id}
                      style={{ fontFamily: f.family }}
                      className={fontFamilyId === f.id ? 'active' : ''}
                      onClick={() => {
                       setFontFamilyId(f.id);
                       localStorage.setItem('wf-font-family', f.id);
                      }}
                    >
                     {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="wf-setting-group">
            <span className="wf-group-label">Workspace</span>
            <button type="button" className="wf-drawer-action" onClick={toggleFullscreen}>
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              <span>{isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}</span>
            </button>
          </div>
        {status !== 'finished' && (
          <div
            className={`wf-bottom-shortcut ${status === 'running' ? 'is-typing' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
          </div>
        )}
        </div>
      </aside>

      {showCustomModal && (
        <div
          onClick={() => setShowCustomModal(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 80,
            background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%', maxWidth: '520px', borderRadius: '14px',
              border: '1px solid var(--line)', background: 'var(--surface-solid)',
              padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '15px', color: 'var(--text)' }}>Custom Practice Text</h3>
              <button type="button" onClick={() => setShowCustomModal(false)} style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <textarea
              rows={6}
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Paste any paragraph, essay, speech, or code snippet to practice..."
              style={{
                width: '100%', padding: '10px 12px', borderRadius: '10px',
                border: '1px solid var(--line)', background: 'var(--surface-2)',
                color: 'var(--text)', fontSize: '13px', resize: 'vertical',
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button type="button" className="wf-btn-secondary" onClick={() => setShowCustomModal(false)}>Cancel</button>
              <button
                type="button"
                className="wf-btn-primary"
                onClick={() => {
                  localStorage.setItem('wf-custom-text', customText);
                  setShowCustomModal(false);
                  setCategory('custom');
                  setDuration(0);
                  resetTest('custom');
                }}
              >
                Use Text
              </button>
            </div>
          </div>
        </div>
      )}

      {status !== 'finished' ? (
        /* ==================== 1. CALM DISTRACTION-FREE TYPING SCREEN ==================== */
        <div className="wf-typing-center">
          {/* Frosted Mode & Duration Pill Bar */}
        <div
         className={`wf-controls-row ${status === 'running' ? 'is-hidden' : ''}`}
         onClick={(e) => e.stopPropagation()}
        >
         <div ref={pillBarRef} className="wf-mode-pill">
           {catGlider.ready && (
             <span
               className="wf-pill-glider"
               style={{ transform: `translateX(${catGlider.left}px)`, width: `${catGlider.width}px` }}
             />
           )}
           {durGlider.ready && (
             <span
               className="wf-pill-glider"
               style={{ transform: `translateX(${durGlider.left}px)`, width: `${durGlider.width}px` }}
             />
           )}

              {['words', 'quotes', 'calm', 'custom'].map(cat => (
                <button
                  type="button"
                  key={cat}
                  ref={el => (catBtnRefs.current[cat] = el)}
                  className={category === cat ? 'active' : ''}
                  onClick={() => handleSelectCategory(cat)}
                >
                  {cat}
                </button>
              ))}
              <span className="wf-pill-divider" />
              {[15, 30, 60].map(sec => (
                <button
                  type="button"
                  key={sec}
                  ref={el => (durBtnRefs.current[sec] = el)}
                  className={`${duration === sec ? 'active' : ''} ${category === 'calm' ? 'is-locked' : ''}`}
                  disabled={category === 'calm'}
                  onClick={() => setDuration(sec)}
                  title={category === 'calm' ? 'Calm mode runs endlessly (∞)' : `${sec} seconds`}
                >
                  {sec}s
                </button>
              ))}
              <button
                type="button"
                ref={el => (durBtnRefs.current[0] = el)}
                className={duration === 0 ? 'active' : ''}
                onClick={() => setDuration(0)}
                title="Endless Zen Mode (Press Enter when done)"
              >
                ∞
              </button>
         </div>

         <button
           type="button"
           className={`wf-pill-settings-btn ${isSettingsOpen ? 'active' : ''}`}
           onClick={onToggleSettings}
           title="Typing Settings"
           aria-label="Typing Settings"
         >
           <Settings2 size={16} />
         </button>
       </div>

          {/* Centered Monospace Text Block (Zero live timers or WPM clutter) */}
          <div
            key={textTransitionKey}
            ref={textBoxRef}
            className={`wf-text-block wf-text-morph size-${fontSize}`}
            style={{ fontFamily: activeFontFamily }}
          >
            <div
              className="wf-text-track"
              style={{ transform: `translate3d(0, -${lineOffset}px, 0)` }}
            >
              <span
                className={`wf-caret style-${caretStyle} ${status === 'idle' ? 'idle' : ''}`}
                style={{
                  transform: `translate3d(${caretPos.left}px, ${caretPos.top}px, 0)`,
                  height: `${caretPos.height}px`,
                }}
              />
              {targetText.split('').map((char, idx) => {
                const isTyped = idx < typed.length;
                const stateClass = isTyped ? (typed[idx] === char ? 'correct' : 'incorrect') : '';
                return (
                  <span
                    key={idx}
                    ref={idx === typed.length ? activeCharRef : null}
                    className={`wf-char ${stateClass}`}
                  >
                    {char}
                  </span>
                );
              })}
            </div>
          </div>

{/* Circular Restart Button Below Text */}
          <div
            className={`wf-restart-wrap ${status === 'running' ? 'is-typing' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="wf-restart-icon-btn"
              onClick={() => resetTest()}
              title="Restart test (Tab + Enter)"
              aria-label="Restart test"
            >
              <RotateCcw size={17} />
            </button>
          </div>
        </div>
      ) : (
        /* ==================== 2. FROSTED RESULT SCREEN ==================== */
        <div className="wf-results-view">
          <div className="wf-result-badge">
            <Check size={14} /> <span>Test completed</span>
          </div>

          <div className="wf-result-hero">
            <h1>{results.wpm} <span>WPM</span></h1>
            <p>
              {results.diffFromLast > 0
                ? `Great job! You typed ${results.diffFromLast} WPM faster than your last test.`
                : 'Session complete. Keep a steady, unhurried rhythm.'}
            </p>
          </div>

          <div className="wf-result-cards">
            <div className="wf-glass-card">
              <strong>{results.accuracy}%</strong>
              <span>Accuracy</span>
            </div>
            <div className="wf-glass-card">
              <strong>{results.correct}</strong>
              <span>Correct</span>
            </div>
            <div className="wf-glass-card">
              <strong>{results.errors}</strong>
              <span>Errors</span>
            </div>
            <div className="wf-glass-card">
              <strong>{results.rawWpm}</strong>
              <span>Raw WPM</span>
            </div>
            <div className="wf-glass-card">
              <strong>{results.consistency}%</strong>
              <span>Consistency</span>
            </div>

          </div>

          <div className="wf-chart-card">
            <div className="wf-chart-head">
              <h3>Your performance</h3>
              <div className="wf-chart-legend">
                <span><i className="dot-current" /> Current Test</span>
                <span><i className="dot-avg" /> Your Average</span>
              </div>
            </div>

            <div
              ref={chartBoxRef}
              className="wf-chart-box"
              onMouseMove={handleChartMouseMove}
              onMouseLeave={() => setHoverPoint(null)}
            >
              <svg viewBox="0 0 500 130" className="wf-chart-svg" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="wfWpmGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path d="M 0,95 L 125,82 L 250,74 L 375,68 L 500,64" className="wf-line-avg" />
                <path d={chartData.linePath} className="wf-line-current" />
                <path d={`${chartData.linePath} L 500,130 L 0,130 Z`} fill="url(#wfWpmGrad)" />
              </svg>

              {/* Interactive Hover Vertical Guide Line, Glowing Node & Frosted WPM Pill */}
              {hoverPoint && (
                <>
                  <div
                    className="wf-chart-vline"
                    style={{ left: `${hoverPoint.percentX}%` }}
                  />
                  <div
                    className="wf-chart-dot"
                    style={{
                      left: `${hoverPoint.percentX}%`,
                      top: `${hoverPoint.percentY}%`,
                    }}
                  />
                  <div
                    className={`wf-chart-pill ${hoverPoint.percentX > 76 ? 'flip-left' : ''}`}
                    style={{ left: `${hoverPoint.percentX}%` }}
                  >
                    <strong>{hoverPoint.wpm} WPM</strong>
                    <span>{hoverPoint.sec}s</span>
                  </div>
                </>
              )}
            </div>

            <div className="wf-chart-axis">
              <span>0s</span>
              <span>{Math.round(results.activeSeconds * 0.25)}s</span>
              <span>{Math.round(results.activeSeconds * 0.5)}s</span>
              <span>{Math.round(results.activeSeconds * 0.75)}s</span>
              <span>{results.activeSeconds}s</span>
            </div>
          </div>

          <div className="wf-milestones">
            <div><Award size={15} /> Personal Best: <strong>{results.personalBest} WPM</strong></div>
            <div><TrendingUp size={15} /> <strong>{results.diffFromLast >= 0 ? `+${results.diffFromLast}` : results.diffFromLast} WPM</strong> vs last test</div>
          </div>
          
          {results.slowBigrams.length > 0 && (
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '12px', color: 'var(--muted)', alignSelf: 'center' }}>Slowest pairs:</span>
              {results.slowBigrams.map(b => (
                <span
                  key={b.pair}
                  style={{
                    fontSize: '12px', padding: '4px 10px', borderRadius: '999px',
                    border: '1px solid var(--line)', background: 'var(--surface-2)',
                    color: 'var(--text)', fontFamily: 'monospace',
                  }}
                >
                  {b.pair} · {b.avg}ms
                </span>
              ))}
            </div>
          )}

          <div className="wf-result-actions">
            <button type="button" className="wf-btn-primary" onClick={() => resetTest()}>
              <RotateCcw size={15} /> Try Again
            </button>
            <button type="button" className="wf-btn-secondary" onClick={handleShareResult}>
              <Share2 size={15} /> {shareStatus || 'Share Result'}
            </button>
            <button type="button" className="wf-btn-secondary" onClick={handleDownloadCard}>
              <Download size={15} /> Save Card
            </button>
            <button
              type="button"
              className="wf-btn-secondary"
              onClick={() => { setCategory('words'); resetTest('words'); }}
            >
              <BarChart2 size={15} /> Practice Slow Keys
            </button>
          </div>
        </div>
      )}
      {status !== 'finished' && (
        <div className={`wf-bottom-shortcut ${status === 'running' ? 'is-typing' : ''}`} onClick={(e) => e.stopPropagation()}>
          <kbd className={tabArmed ? 'is-armed' : ''}>tab</kbd>
          <span>+</span>
          <kbd>enter</kbd>
        </div>
      )}
    </div>
  );
}