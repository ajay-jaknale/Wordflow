import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';

const ART_PRESETS = [
  // --- MASTERPIECES (8) ---
  { id: 'vangogh-self', name: 'Van Gogh (Self-Portrait)', category: 'Masterpieces', url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=400&auto=format&fit=crop' },
  { id: 'wave-hokusai', name: 'Hokusai (The Great Wave)', category: 'Masterpieces', url: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=400&auto=format&fit=crop' },
  { id: 'monet-lilies', name: 'Monet (Water Lilies)', category: 'Masterpieces', url: 'https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?q=80&w=400&auto=format&fit=crop' },
  { id: 'klimt-kiss', name: 'Gustav Klimt (The Kiss)', category: 'Masterpieces', url: 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?q=80&w=400&auto=format&fit=crop' },
  { id: 'classic-oil-1', name: 'Classical Floral Oil', category: 'Masterpieces', url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=400&auto=format&fit=crop' },
  { id: 'classic-oil-2', name: 'Impressionist Garden', category: 'Masterpieces', url: 'https://images.unsplash.com/photo-1578301978018-3005759f48f7?q=80&w=400&auto=format&fit=crop' },
  { id: 'abstract-paint', name: 'Abstract Expressionist', category: 'Masterpieces', url: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=400&auto=format&fit=crop' },
  { id: 'vintage-fresco', name: 'Classical Oil', category: 'Masterpieces', url: 'https://images.unsplash.com/photo-1576016770956-debb63d92058?q=80&w=400&auto=format&fit=crop' },



  // --- LANDMARKS & PLACES (8) ---
  { id: 'fuji-japan', name: 'Mount Fuji', category: 'Places', url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=400&auto=format&fit=crop' },
  { id: 'eiffel-paris', name: 'Eiffel Tower, Paris', category: 'Places', url: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?q=80&w=400&auto=format&fit=crop' },
  { id: 'venice-canal', name: 'Venice Grand Canal', category: 'Places', url: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?q=80&w=400&auto=format&fit=crop' },
  { id: 'colosseum-rome', name: 'Colosseum, Rome', category: 'Places', url: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=400&auto=format&fit=crop' },
  { id: 'taj-mahal', name: 'Taj Mahal, Agra', category: 'Places', url: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=400&auto=format&fit=crop' },
  { id: 'kyoto-temple', name: 'Kyoto Pagoda', category: 'Places', url: 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?q=80&w=400&auto=format&fit=crop' },
  { id: 'santorini-greece', name: 'Santorini Coast', category: 'Places', url: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=400&auto=format&fit=crop' },
  { id: 'big-ben', name: 'London Skyline', category: 'Places', url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=400&auto=format&fit=crop' },

  // --- ANIMALS (6) ---
  { id: 'vintage-tiger', name: 'Bengal Tiger', category: 'Animals', url: 'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?q=80&w=400&auto=format&fit=crop' },
  { id: 'audubon-birds', name: 'Tropical Bird', category: 'Animals', url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=400&auto=format&fit=crop' },
  { id: 'owl-portrait', name: 'Woodland Owl', category: 'Animals', url: 'https://images.unsplash.com/photo-1543549790-8b5f4a028cfb?q=80&w=400&auto=format&fit=crop' },
  { id: 'fox-autumn', name: 'Red Fox', category: 'Animals', url: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?q=80&w=400&auto=format&fit=crop' },
  { id: 'koi-fish', name: 'Koi Pond', category: 'Animals', url: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?q=80&w=400&auto=format&fit=crop' },
  { id: 'butterfly-macro', name: 'Monarch Butterfly', category: 'Animals', url: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?q=80&w=400&auto=format&fit=crop' },

  // --- PLANTS & NATURE (6) ---
  { id: 'botanical-ferns', name: 'Botanical Ferns', category: 'Plants', url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=400&auto=format&fit=crop' },
  { id: 'sunflowers', name: 'Sunflower Field', category: 'Plants', url: 'https://images.unsplash.com/photo-1470509037663-253afd7f0f51?q=80&w=400&auto=format&fit=crop' },
  { id: 'cherry-blossom', name: 'Cherry Blossoms', category: 'Plants', url: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?q=80&w=400&auto=format&fit=crop' },
  { id: 'autumn-leaves', name: 'Autumn Maple', category: 'Plants', url: 'https://images.unsplash.com/photo-1507371341162-763b5e419408?q=80&w=400&auto=format&fit=crop' },
  { id: 'monstera-leaf', name: 'Tropical Monstera', category: 'Plants', url: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?q=80&w=400&auto=format&fit=crop' },
  { id: 'lavender-rows', name: 'Lavender Field', category: 'Plants', url: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?q=80&w=400&auto=format&fit=crop' },
];


export default function ArtfulQRCodeGenerator() {
  const [text, setText] = useState('https://www.getwordflow.com');
  const [selectedPreset, setSelectedPreset] = useState(ART_PRESETS[0]);
  const [customImage, setCustomImage] = useState(null);
  const [grain, setGrain] = useState(32);       // Film grain amount
  const [dotScale, setDotScale] = useState(0.42); // Halftone dot size
  const [contrast, setContrast] = useState(65);   // Blending balance
  const [category, setCategory] = useState('Masterpieces');
  
  const canvasRef = useRef(null);
  const [loadedImg, setLoadedImg] = useState(null);

  // Load image whenever preset or custom upload changes
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => setLoadedImg(img);
    img.src = customImage || selectedPreset.url;
  }, [selectedPreset, customImage]);

  // Redraw canvas on value change
  useEffect(() => {
    if (!loadedImg || !canvasRef.current) return;
    renderArtQr(canvasRef.current, loadedImg);
  }, [text, loadedImg, grain, dotScale, contrast]);

  const handleCustomUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomImage(url);
    }
  };
  const handleRandomArt = () => {
    const random = ART_PRESETS[Math.floor(Math.random() * ART_PRESETS.length)];
    setCategory(random.category);
    setSelectedPreset(random);
    setCustomImage(null);
  };

  const renderArtQr = (canvas, bgImg) => {
    const ctx = canvas.getContext('2d');
    const qr = QRCode.create(text, { errorCorrectionLevel: 'H' });
    const count = qr.modules.size;
    const data = qr.modules.data;

    const size = 800;
    const padding = 60; // Card border margin
    const innerSize = size - padding * 2;
    const cell = innerSize / count;

    canvas.width = size;
    canvas.height = size;

    // 1. Base card background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);

    // Subtle drop shadow on the inner artwork area
    ctx.shadowColor = 'rgba(0, 0, 0, 0.08)';
    ctx.shadowBlur = 15;
    ctx.fillRect(padding, padding, innerSize, innerSize);
    ctx.shadowBlur = 0; // reset

    // 2. Draw artwork clipped inside inner card
    ctx.save();
    ctx.beginPath();
    ctx.rect(padding, padding, innerSize, innerSize);
    ctx.clip();

    const imgRatio = bgImg.width / bgImg.height;
    let w = innerSize, h = innerSize, x = padding, y = padding;
    if (imgRatio > 1) {
      w = innerSize * imgRatio;
      x = padding - (w - innerSize) / 2;
    } else {
      h = innerSize / imgRatio;
      y = padding - (h - innerSize) / 2;
    }

    ctx.filter = `contrast(${1 + contrast / 200}) saturate(1.15)`;
    ctx.drawImage(bgImg, x, y, w, h);
    ctx.filter = 'none';
    ctx.restore();

    // 3. Render modules & position markers
    const isFinder = (r, c) => (r < 8 && c < 8) || (r < 8 && c >= count - 8) || (r >= count - 8 && c < 8);

    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        const isDark = data[r * count + c] === 1;
        const px = padding + c * cell;
        const py = padding + r * cell;

        if (isFinder(r, c)) {
          // Classic solid corner markers from id-3ced-6-image.png
          ctx.fillStyle = isDark ? '#141413' : '#F6F4F0';
          ctx.fillRect(px, py, cell + 0.3, cell + 0.3);
        } else if (isDark) {
          // Halftone dither dot with organic slight jitter
          const jitterX = (Math.random() - 0.5) * cell * 0.05;
          const jitterY = (Math.random() - 0.5) * cell * 0.05;
          const radius = (cell * dotScale * 0.5) * (0.92 + Math.random() * 0.16);

          ctx.beginPath();
          ctx.arc(px + cell / 2 + jitterX, py + cell / 2 + jitterY, radius, 0, Math.PI * 2);
          ctx.fillStyle = '#141413';
          ctx.fill();
        }
      }
    }

    // 4. Heavy analog film grain pass over the whole image
    if (grain > 0) {
      const imgData = ctx.getImageData(0, 0, size, size);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        const noise = (Math.random() - 0.5) * grain * 1.5;
        d[i] = Math.min(255, Math.max(0, d[i] + noise));
        d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + noise));
        d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + noise));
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

        {/* Input */}
        <div style={{ marginBottom: '14px' }}>
          <label style={{ fontSize: '12px', fontWeight: '500', display: 'block', marginBottom: '6px' }}>URL / Text to Encode</label>
          <input
            type="text"
            className="input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="https://example.com"
            style={{ width: '100%' }}
          />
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
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '14px' }}>
            {ART_PRESETS.filter(p => p.category === category).map(p => (
              <button
                key={p.id}
                onClick={() => { setSelectedPreset(p); setCustomImage(null); }}
                style={{
                  border: selectedPreset.id === p.id && !customImage ? '2px solid var(--accent)' : '1px solid var(--line)',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  padding: 0,
                  cursor: 'pointer',
                  aspectRatio: '1',
                  background: '#000'
                }}
                title={p.name}
              >
                <img src={p.url} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </button>
            ))}
          </div>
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
