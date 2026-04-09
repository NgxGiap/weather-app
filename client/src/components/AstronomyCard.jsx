const moonEmojis = {
  'New Moon': '🌑',
  'Waxing Crescent': '🌒',
  'First Quarter': '🌓',
  'Waxing Gibbous': '🌔',
  'Full Moon': '🌕',
  'Waning Gibbous': '🌖',
  'Last Quarter': '🌗',
  'Waning Crescent': '🌘',
};

export default function AstronomyCard({ data }) {
  const astro = data.forecast?.days?.[0]?.astro;
  if (!astro) return null;

  return (
    <div className="glass fade-in">
      <div style={{ padding: '20px 20px 4px' }} className="section-label">Thiên văn</div>
      <div className="astro-row">
        <div className="astro-item">
          <div className="astro-icon">🌅</div>
          <div className="astro-label">Bình minh</div>
          <div className="astro-time">{astro.sunrise || '—'}</div>
        </div>
        <div className="astro-divider" />
        <div className="astro-item">
          <div className="astro-icon">🌇</div>
          <div className="astro-label">Hoàng hôn</div>
          <div className="astro-time">{astro.sunset || '—'}</div>
        </div>
        <div className="astro-divider" />
        <div className="astro-item">
          <div className="astro-icon">{moonEmojis[astro.moonPhase] || '🌙'}</div>
          <div className="astro-label">Pha trăng</div>
          <div className="astro-time" style={{ fontSize: '1rem' }}>{astro.moonPhase || '—'}</div>
        </div>
        <div className="astro-divider" />
        <div className="astro-item">
          <div className="astro-icon">🌑</div>
          <div className="astro-label">Mọc trăng</div>
          <div className="astro-time">{astro.moonrise || '—'}</div>
        </div>
      </div>
    </div>
  );
}