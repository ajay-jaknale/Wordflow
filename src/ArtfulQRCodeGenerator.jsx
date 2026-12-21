import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';

const CURATED_ART = [
  // --- MASTERPIECES (12) ---
  { category: 'Masterpieces', name: 'Van Gogh — Starry Night', file: 'File:Van Gogh - Starry Night - Google Art Project.jpg' },
  { category: 'Masterpieces', name: 'Gustav Klimt — The Kiss', file: 'File:The Kiss - Gustav Klimt - Google Cultural Institute.jpg' },
  { category: 'Masterpieces', name: 'Hokusai — The Great Wave', file: 'File:Katsushika Hokusai - The Great Wave off the Coast of Kanagawa.jpg' },
  { category: 'Masterpieces', name: 'Claude Monet — Impression, Sunrise', file: 'File:Monet - Impression, Sunrise.jpg' },
  { category: 'Masterpieces', name: 'Van Gogh — Café Terrace at Night', file: 'File:Vincent Willem van Gogh - Cafe Terrace at Night (Yorck).jpg' },
  { category: 'Masterpieces', name: 'Georges Seurat — La Grande Jatte', file: 'File:Georges Seurat - A Sunday on La Grande Jatte -- 1884 - Google Art Project.jpg' },
  { category: 'Masterpieces', name: 'Edvard Munch — The Scream', file: 'File:Edvard Munch - The Scream - Google Art Project.jpg' },
  { category: 'Masterpieces', name: 'Kandinsky — Concentric Circles', file: 'File:Wassily Kandinsky Color Study. Squares with Concentric Circles.jpg' },
  { category: 'Masterpieces', name: 'Kandinsky — Yellow-Red-Blue', file: 'File:Gelb-Rot-Blau, by Wassily Kandinsky.jpg' },
  { category: 'Masterpieces', name: 'Kandinsky — Composition VII', file: 'File:Composition VII - Wassily Kandinsky, GAC.jpg' },
  { category: 'Masterpieces', name: 'Henri Rousseau — Sleeping Gypsy', file: 'File:Henri Rousseau 010.jpg' },
  { category: 'Masterpieces', name: 'Botticelli — Birth of Venus', file: 'File:Sandro Botticelli - La nascita di Venere - Google Art Project - edited.jpg' },

  // --- ANIMALS (12) ---
  { category: 'Animals', name: 'Franz Marc — The Tiger', file: 'File:Marc, Franz - The Tiger - Google Art Project.jpg' },
  { category: 'Animals', name: 'Franz Marc — The Foxes', file: 'File:Franz Marc - The Foxes - Google Art Project.jpg' },
  { category: 'Animals', name: 'Franz Marc — Blue Horse', file: 'File:Marc, Franz - Blue Horse I - Google Art Project.jpg' },
  { category: 'Animals', name: 'Franz Marc — Yellow Cow', file: 'File:Franz Marc-The Yellow Cow-1911.jpg' },
  { category: 'Animals', name: 'Henri Rousseau — Tropical Tiger', file: 'File:Surprised-Rousseau.jpg' },
  { category: 'Animals', name: 'Ohara Koson — Kingfisher', file: 'File:Koson - kingfisher.jpg' },
  { category: 'Animals', name: 'Ohara Koson — Koi Carp', file: 'File:Koson - carps.jpg' },
  { category: 'Animals', name: 'Ohara Koson — Peacock', file: 'File:Koson - peacock.jpg' },
  { category: 'Animals', name: 'Ohara Koson — Mandarin Ducks', file: 'File:Koson - mandarin-ducks.jpg' },
  { category: 'Animals', name: 'Ohara Koson — Crow & Blossom', file: 'File:Crow and blossom by Ohara Koson.jpg' },
  { category: 'Animals', name: 'Audubon — Greater Flamingo', file: 'File:Audubon-Flamingo.jpg' },
  { category: 'Animals', name: 'Audubon — Whooping Crane', file: 'File:226 Hooping Crane.jpg' },

  // --- PLANTS (12) ---
  { category: 'Plants', name: 'Van Gogh — Sunflowers', file: 'File:Vincent van Gogh - Sunflowers (1888, National Gallery London).jpg' },
  { category: 'Plants', name: 'Van Gogh — Almond Blossom', file: 'File:Vincent van Gogh - Almond blossom - Google Art Project.jpg' },
  { category: 'Plants', name: 'Van Gogh — Irises', file: 'File:Vincent van Gogh - Irises (1889).jpg' },
  { category: 'Plants', name: 'Claude Monet — Water Lilies', file: 'File:Claude Monet - Water Lilies - 1933.1157 - Art Institute of Chicago.jpg' },
  { category: 'Plants', name: 'Monet — Garden at Giverny', file: 'File:Claude Monet The Artist\'s Garden at Giverny.jpg' },
  { category: 'Plants', name: 'Klimt — Farm Garden', file: 'File:Gustav Klimt, 1907, Farm Garden with Sunflowers, Österreichische Galerie Belvedere.jpg' },
  { category: 'Plants', name: 'Klimt — Birch Forest', file: 'File:Gustav klimt birch forest100550).jpg' },
  { category: 'Plants', name: 'Henri Rousseau — Exotic Jungle', file: 'File:Henri Rousseau - Exotic Landscape.jpg' },
  { category: 'Plants', name: 'Henri Rousseau — Equatorial Jungle', file: 'File:Henri Rousseau, The Equatorial Jungle, 1909, NGA 46688.jpg' },
  { category: 'Plants', name: 'Odilon Redon — Vase of Flowers', file: 'File:Odilon Redon - Vase of Flowers - Google Art Project.jpg' },
  { category: 'Plants', name: 'Odilon Redon — Mixed Flowers', file: 'File:Odilon Redon - Large Green Vase with Mixed Flowers - Google Art Project.jpg' },
  { category: 'Plants', name: 'Ohara Koson — Flowering Iris', file: 'File:Koson - flowering-iris-1934.jpg' },

  // --- PLACES (12) ---
  { category: 'Places', name: 'Hokusai — Red Fuji', file: 'File:Red Fuji southern wind clear morning.jpg' },
  { category: 'Places', name: 'Monet — Japanese Bridge', file: 'File:Claude Monet - Water Lilies and Japanese Bridge.jpg' },
  { category: 'Places', name: 'Paul Signac — Port of Saint-Tropez', file: 'File:Paul Signac - The Port of Saint-Tropez - Google Art Project.jpg' },
  { category: 'Places', name: 'Paul Signac — Venice Grand Canal', file: 'File:Paul Signac, Grand Canal (Venise).jpg' },
  { category: 'Places', name: 'Monet — San Giorgio Maggiore, Venice', file: 'File:Monet, Claude - The Church of San Giorgio Maggiore, Venice - Google Art Project.jpg' },
  { category: 'Places', name: 'Monet — Houses of Parliament', file: 'File:Claude Monet - Houses of Parliament, Sunlight Effect (Le Parlement, effet de soleil) - Google Art Project.jpg' },
  { category: 'Places', name: 'Van Gogh — Starry Night Over the Rhône', file: 'File:Starry Night Over the Rhone.jpg' },
  { category: 'Places', name: 'Van Gogh — Wheat Field with Cypresses', file: 'File:Vincent van Gogh - Wheat Field with Cypresses (National Gallery version).jpg' },
  { category: 'Places', name: 'Claude Monet — Poppy Field', file: 'File:Claude Monet - Poppy Field - Google Art Project.jpg' },
  { category: 'Places', name: 'Paul Signac — Pine Tree at Saint-Tropez', file: 'File:Paul Signac, 1909, The Pine Tree at Saint Tropez, oil on canvas, 72 x 92 cm, Pushkin Museum, Moscow.jpg' },
  { category: 'Places', name: 'Hiroshige — Cherry Blossoms & Fuji', file: 'File:Hiroshige, 36 Views of Mount Fuji Series 7.jpg' },
  { category: 'Places', name: 'Hokusai — Fuji from Mannen Bridge', file: 'File:Fuji seen through the Mannen bridge at Fukagawa.jpg' },
];




export default function ArtfulQRCodeGenerator() {
  const [text, setText] = useState('https://www.getwordflow.com');
  const [contentType, setContentType] = useState('link'); // 'link' | 'wifi' | 'vcard' | 'email' | 'sms'
  const [wifi, setWifi] = useState({ ssid: '', password: '', encryption: 'WPA', hidden: false });
  const [vcard, setVcard] = useState({ firstName: '', lastName: '', phone: '', email: '', org: '', url: '' });
  const [emailData, setEmailData] = useState({ to: '', subject: '', body: '' });
  const [sms, setSms] = useState({ phone: '', message: '' });
  const [exportSize, setExportSize] = useState(900);
  const [ecLevel, setEcLevel] = useState('H');
  const [presets, setPresets] = useState([]);
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [loadingArt, setLoadingArt] = useState(true);
  const [customImage, setCustomImage] = useState(null);
  const [grain, setGrain] = useState(32);       // Film grain amount
  const [dotScale, setDotScale] = useState(0.42); // Halftone dot size
  const [contrast, setContrast] = useState(65);   // Blending balance
  const [category, setCategory] = useState('Masterpieces');
  
    // Load 48 curated vibrant public-domain paintings (12 per category)
  useEffect(() => {
    const cached = sessionStorage.getItem('wf_art_presets_v4');
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed.length > 0) {
        setPresets(parsed);
        setSelectedPreset(parsed[0]);
        setLoadingArt(false);
        return;
      }
    }

    let cancelled = false;
    async function loadPaintings() {
      try {
        const categories = ['Masterpieces', 'Animals', 'Plants', 'Places'];
        const urlMap = new Map();

        await Promise.all(
          categories.map(async (cat) => {
            const titles = CURATED_ART.filter((a) => a.category === cat)
              .map((a) => a.file)
              .join('|');
            const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(
              titles
            )}&prop=imageinfo&iiprop=url&iiurlwidth=500&format=json&origin=*`;

            const res = await fetch(apiUrl);
            if (!res.ok) return;
            const json = await res.json();
            Object.values(json.query?.pages || {}).forEach((p) => {
              const thumb = p.imageinfo?.[0]?.thumburl;
              if (p.title && thumb) {
                urlMap.set(p.title.toLowerCase(), thumb);
              }
            });
          })
        );

        if (cancelled) return;
        const resolved = CURATED_ART.map((item, idx) => ({
          id: `${item.category.toLowerCase()}-${idx}`,
          name: item.name,
          category: item.category,
          url: urlMap.get(item.file.toLowerCase()),
        })).filter((item) => Boolean(item.url));

        setPresets(resolved);
        setSelectedPreset(resolved[0] || null);
        if (resolved.length > 0) {
          sessionStorage.setItem('wf_art_presets_v4', JSON.stringify(resolved));
        }
      } catch (err) {
        console.error('Failed to load curated paintings:', err);
      } finally {
        if (!cancelled) setLoadingArt(false);
      }
    }

    loadPaintings();
    return () => { cancelled = true; };
  }, []);


  const canvasRef = useRef(null);
  const [loadedImg, setLoadedImg] = useState(null);

    // Load image whenever preset or custom upload changes
  useEffect(() => {
    const src = customImage || selectedPreset?.url;
    if (!src) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => setLoadedImg(img);
    img.src = src;
  }, [selectedPreset, customImage]);


  // Redraw canvas on value change
  useEffect(() => {
    if (!loadedImg || !canvasRef.current) return;
    renderArtQr(canvasRef.current, loadedImg);
  }, [text, contentType, wifi, vcard, emailData, sms, exportSize, ecLevel, loadedImg, grain, dotScale, contrast]);


  const handleCustomUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomImage(url);
    }
  };
  const handleRandomArt = () => {
    if (!presets.length) return;
    const random = presets[Math.floor(Math.random() * presets.length)];
    setCategory(random.category);
    setSelectedPreset(random);
    setCustomImage(null);
  };

  const getQrPayload = () => {
    const esc = (s = '') => s.replace(/([\\;,:"])/g, '\\$1');

    if (contentType === 'wifi') {
      if (!wifi.ssid.trim()) return 'https://www.getwordflow.com';
      return `WIFI:T:${wifi.encryption};S:${esc(wifi.ssid)};P:${esc(wifi.password)};H:${wifi.hidden ? 'true' : 'false'};;`;
    }
    if (contentType === 'vcard') {
      const fullName = `${vcard.firstName} ${vcard.lastName}`.trim();
      if (!fullName && !vcard.phone && !vcard.email) return 'https://www.getwordflow.com';
      return [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${vcard.lastName};${vcard.firstName};;;`,
        `FN:${fullName}`,
        vcard.org ? `ORG:${vcard.org}` : '',
        vcard.phone ? `TEL:${vcard.phone}` : '',
        vcard.email ? `EMAIL:${vcard.email}` : '',
        vcard.url ? `URL:${vcard.url}` : '',
        'END:VCARD',
      ].filter(Boolean).join('\n');
    }
    if (contentType === 'email') {
      if (!emailData.to.trim()) return 'https://www.getwordflow.com';
      const params = new URLSearchParams();
      if (emailData.subject) params.set('subject', emailData.subject);
      if (emailData.body) params.set('body', emailData.body);
      const q = params.toString();
      return `mailto:${emailData.to.trim()}${q ? `?${q}` : ''}`;
    }
    if (contentType === 'sms') {
      if (!sms.phone.trim()) return 'https://www.getwordflow.com';
      return `SMSTO:${sms.phone.trim()}:${sms.message || ''}`;
    }
    return text.trim() || 'https://www.getwordflow.com';
  };


  const renderArtQr = (canvas, bgImg) => {
    const size = exportSize;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    const qr = QRCode.create(getQrPayload(), {
      errorCorrectionLevel: ecLevel,
    });
    const count = qr.modules.size;
    const quiet = 3; // Clean border so phone cameras detect the QR immediately
    const totalModules = count + quiet * 2;
    const cell = size / totalModules;
    const pad = quiet * cell;
    const qrArea = count * cell;

    // 1. Clean warm-paper quiet zone background
    ctx.fillStyle = '#f8f6f0';
    ctx.fillRect(0, 0, size, size);

    // 2. Draw painting cropped to cover the QR area (leaving quiet zone clean)
    ctx.save();
    ctx.beginPath();
    ctx.rect(pad, pad, qrArea, qrArea);
    ctx.clip();

    const imgRatio = bgImg.width / bgImg.height;
    let drawW = qrArea;
    let drawH = qrArea;
    let offsetX = pad;
    let offsetY = pad;
    if (imgRatio > 1) {
      drawW = qrArea * imgRatio;
      offsetX = pad - (drawW - qrArea) / 2;
    } else {
      drawH = qrArea / imgRatio;
      offsetY = pad - (drawH - qrArea) / 2;
    }
    ctx.drawImage(bgImg, offsetX, offsetY, drawW, drawH);

    // Subtle tonal wash based on contrast slider so dots pop cleanly
    const wash = Math.max(0, Math.min(0.45, (contrast - 40) / 150));
    if (wash > 0) {
      ctx.fillStyle = `rgba(248, 246, 240, ${wash})`;
      ctx.fillRect(pad, pad, qrArea, qrArea);
    }
    ctx.restore();

    // Helper: check if (row, col) is inside one of the 3 corner finder patterns (including 1-cell separator)
    const isFinder = (r, c) =>
      (r < 8 && c < 8) ||
      (r < 8 && c >= count - 8) ||
      (r >= count - 8 && c < 8);

    // 3. Draw data modules: BOTH dark and light center dots so dark art never corrupts white modules
    const scale = Math.max(0.36, Math.min(0.75, dotScale));
    const dotSize = cell * scale;
    const dotOffset = (cell - dotSize) / 2;

    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (isFinder(r, c)) continue;
        const isDark = qr.modules.get(r, c);
        const x = pad + c * cell + dotOffset;
        const y = pad + r * cell + dotOffset;

        ctx.fillStyle = isDark ? 'rgba(15, 15, 18, 0.94)' : 'rgba(250, 248, 244, 0.92)';
        ctx.beginPath();
        ctx.arc(x + dotSize / 2, y + dotSize / 2, dotSize / 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4. Draw crisp, high-contrast Finder Patterns (corners)
    const drawFinder = (startRow, startCol) => {
      const x = pad + startCol * cell;
      const y = pad + startRow * cell;

      // White 1-cell separator backing
      ctx.fillStyle = '#faf8f4';
      ctx.fillRect(x - cell * 0.5, y - cell * 0.5, cell * 8, cell * 8);

      // Outer 7x7 dark frame
      ctx.fillStyle = '#111114';
      ctx.fillRect(x, y, cell * 7, cell * 7);

      // Inner 5x5 light frame
      ctx.fillStyle = '#faf8f4';
      ctx.fillRect(x + cell, y + cell, cell * 5, cell * 5);

      // Center 3x3 dark square
      ctx.fillStyle = '#111114';
      ctx.fillRect(x + cell * 2, y + cell * 2, cell * 3, cell * 3);
    };

    drawFinder(0, 0);
    drawFinder(0, count - 7);
    drawFinder(count - 7, 0);

    // 5. Light analog film grain (capped so it never breaks scan readability)
    if (grain > 0) {
      const imgData = ctx.getImageData(0, 0, size, size);
      const data = imgData.data;
      const strength = Math.min(grain, 45) * 0.65;
      for (let i = 0; i < data.length; i += 4) {
        const noise = (Math.random() - 0.5) * strength;
        data[i] = Math.max(0, Math.min(255, data[i] + noise));
        data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + noise));
        data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + noise));
      }
      ctx.putImageData(imgData, 0, 0);
    }
  };


  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `art-qr-wordflow-${Date.now()}.png`;
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="panel full-width" style={{ padding: '24px', display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
      {/* Left controls panel */}
      <div style={{ flex: '1 1 360px', minWidth: '320px' }}>
        <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>Artful QR Code Generator</h3>
        <p style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '16px' }}>
          Turns any link into scannable artwork using analog halftone stippling.
        </p>

        {/* Content Type Tabs */}
        <div style={{ marginBottom: '14px' }}>
          <div style={{ display: 'flex', gap: '6px', marginBottom: '10px', flexWrap: 'wrap' }}>
            {[
              { id: 'link', label: 'Link / Text' },
              { id: 'wifi', label: 'Wi-Fi' },
              { id: 'vcard', label: 'vCard' },
              { id: 'email', label: 'Email' },
              { id: 'sms', label: 'SMS' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`button ${contentType === tab.id ? 'primary' : 'secondary'}`}
                style={{ fontSize: '11px', padding: '5px 10px' }}
                onClick={() => setContentType(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {contentType === 'link' && (
            <div>
              <label style={{ fontSize: '12px', fontWeight: '500', display: 'block', marginBottom: '6px' }}>
                URL or Plain Text
              </label>
              <textarea
                className="input"
                rows={2}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="https://www.getwordflow.com"
                style={{ width: '100%', resize: 'vertical' }}
              />
            </div>
          )}

          {contentType === 'wifi' && (
            <div style={{ display: 'grid', gap: '8px' }}>
              <input
                type="text"
                className="input"
                placeholder="Network Name (SSID)"
                value={wifi.ssid}
                onChange={(e) => setWifi({ ...wifi, ssid: e.target.value })}
                style={{ width: '100%' }}
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 110px', gap: '8px' }}>
                <input
                  type="text"
                  className="input"
                  placeholder="Password"
                  value={wifi.password}
                  onChange={(e) => setWifi({ ...wifi, password: e.target.value })}
                />
                <select
                  className="input"
                  value={wifi.encryption}
                  onChange={(e) => setWifi({ ...wifi, encryption: e.target.value })}
                >
                  <option value="WPA">WPA/WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">Open</option>
                </select>
              </div>
              <label style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--muted)' }}>
                <input
                  type="checkbox"
                  checked={wifi.hidden}
                  onChange={(e) => setWifi({ ...wifi, hidden: e.target.checked })}
                />
                Hidden network
              </label>
            </div>
          )}

          {contentType === 'vcard' && (
            <div style={{ display: 'grid', gap: '8px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <input
                  type="text"
                  className="input"
                  placeholder="First Name"
                  value={vcard.firstName}
                  onChange={(e) => setVcard({ ...vcard, firstName: e.target.value })}
                />
                <input
                  type="text"
                  className="input"
                  placeholder="Last Name"
                  value={vcard.lastName}
                  onChange={(e) => setVcard({ ...vcard, lastName: e.target.value })}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <input
                  type="tel"
                  className="input"
                  placeholder="Phone"
                  value={vcard.phone}
                  onChange={(e) => setVcard({ ...vcard, phone: e.target.value })}
                />
                <input
                  type="email"
                  className="input"
                  placeholder="Email"
                  value={vcard.email}
                  onChange={(e) => setVcard({ ...vcard, email: e.target.value })}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <input
                  type="text"
                  className="input"
                  placeholder="Company / Org"
                  value={vcard.org}
                  onChange={(e) => setVcard({ ...vcard, org: e.target.value })}
                />
                <input
                  type="url"
                  className="input"
                  placeholder="Website"
                  value={vcard.url}
                  onChange={(e) => setVcard({ ...vcard, url: e.target.value })}
                />
              </div>
            </div>
          )}

          {contentType === 'email' && (
            <div style={{ display: 'grid', gap: '8px' }}>
              <input
                type="email"
                className="input"
                placeholder="Recipient Email"
                value={emailData.to}
                onChange={(e) => setEmailData({ ...emailData, to: e.target.value })}
                style={{ width: '100%' }}
              />
              <input
                type="text"
                className="input"
                placeholder="Subject"
                value={emailData.subject}
                onChange={(e) => setEmailData({ ...emailData, subject: e.target.value })}
                style={{ width: '100%' }}
              />
              <textarea
                className="input"
                rows={2}
                placeholder="Message"
                value={emailData.body}
                onChange={(e) => setEmailData({ ...emailData, body: e.target.value })}
                style={{ width: '100%', resize: 'vertical' }}
              />
            </div>
          )}

          {contentType === 'sms' && (
            <div style={{ display: 'grid', gap: '8px' }}>
              <input
                type="tel"
                className="input"
                placeholder="Phone Number (e.g. +91 9876543210)"
                value={sms.phone}
                onChange={(e) => setSms({ ...sms, phone: e.target.value })}
                style={{ width: '100%' }}
              />
              <textarea
                className="input"
                rows={2}
                placeholder="Pre-filled SMS message"
                value={sms.message}
                onChange={(e) => setSms({ ...sms, message: e.target.value })}
                style={{ width: '100%', resize: 'vertical' }}
              />
            </div>
          )}

          {/* Size & Error Correction */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                Size ({exportSize}px)
              </label>
              <select
                className="qr-select"
                value={exportSize}
                onChange={(e) => setExportSize(Number(e.target.value))}
              >
                <option value={600}>600 × 600</option>
                <option value={900}>900 × 900</option>
                <option value={1200}>1200 × 1200</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                Error Correction
              </label>
              <select
                className="qr-select"
                value={ecLevel}
                onChange={(e) => setEcLevel(e.target.value)}
              >
                <option value="H">High (30%)</option>
                <option value="Q">Quartile (25%)</option>
                <option value="M">Medium (15%)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Preset Category tabs */}
        <div style={{ marginBottom: '12px' }}>
          <label style={{ fontSize: '12px', fontWeight: '500', display: 'block', marginBottom: '6px' }}>Choose Artwork Theme</label>
          <div style={{ display: 'flex', gap: '6px', marginBottom: '10px', overflowX: 'auto' }}>
            {['Masterpieces', 'Animals', 'Plants', 'Places'].map(cat => (
              <button
                key={cat}
                className={`button ${category === cat ? 'primary' : 'secondary'}`}
                style={{ fontSize: '11px', padding: '4px 10px' }}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}

            <button
              type="button"
              className="button secondary"
              style={{ fontSize: '11px', padding: '4px 10px' }}
              onClick={handleRandomArt}
            >
              Shuffle
            </button>
          </div>

          {/* Art Thumbnails grid */}
          {loadingArt ? (
            <div style={{ fontSize: '12px', color: 'var(--muted)', padding: '16px 0' }}>
            Loading museum paintings...
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '14px' }}>
              {presets.filter((p) => p.category === category).map((p) => (
                <button
                  key={p.id}
                  onClick={() => { setSelectedPreset(p); setCustomImage(null); }}
                  style={{
                    border: selectedPreset?.id === p.id && !customImage ? '2px solid var(--accent)' : '1px solid var(--line)',
                    borderRadius: '6px',
                    overflow: 'hidden',
                    padding: 0,
                    cursor: 'pointer',
                    aspectRatio: '1',
                    background: '#000'
                  }}
                  title={p.name}
                >
                  <img src={p.url} alt={p.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Custom Upload */}
        <div style={{ marginBottom: '16px', borderTop: '1px solid var(--line)', paddingTop: '12px' }}>
          <label style={{ fontSize: '12px', fontWeight: '500', display: 'block', marginBottom: '6px' }}>Or upload your own picture</label>
          <input type="file" accept="image/*" onChange={handleCustomUpload} style={{ fontSize: '12px', width: '100%' }} />
        </div>

        {/* Sliders */}
        <div style={{ marginBottom: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
            <span>Film Grain / Texture</span>
            <span>{grain}%</span>
          </div>
          <input type="range" min="10" max="50" value={grain} onChange={(e) => setGrain(parseInt(e.target.value))} style={{ width: '100%' }} />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
            <span>Halftone Dot Scale</span>
            <span>{Math.round(dotScale * 100)}%</span>
          </div>
          <input type="range" min="0.35" max="0.55" step="0.01" value={dotScale} onChange={(e) => setDotScale(parseFloat(e.target.value))} style={{ width: '100%' }} />
        </div>

        <button className="button primary full-width" onClick={handleDownload}>
          Download High-Res Art QR Code
        </button>
      </div>

      {/* Right Preview Card Area */}
      <div style={{ flex: '1 1 360px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#121213', borderRadius: '12px', padding: '24px' }}>
        <div style={{ maxWidth: '380px', width: '100%', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 8px 30px rgba(0,0,0,0.4)', background: '#fff' }}>
          <canvas ref={canvasRef} style={{ width: '100%', display: 'block' }} />
        </div>
        <div style={{ marginTop: '12px', fontSize: '11px', color: '#999', textAlign: 'center' }}>
          ⚡ 100% Client-Side · High Error Correction (H) · Scannable by Any Smartphone
        </div>
      </div>
    </div>
  );
}
