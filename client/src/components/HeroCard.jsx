import weatherIcon from '../utils/weatherIcon';

function temp(c, unit) {
  if (c == null) return '—';
  if (unit === 'F') return Math.round(c * 9/5 + 32);
  return Math.round(c);
}

export default function HeroCard({ data, unit = 'C' }) {
  const c = data.current;
  const l = data.location;
  const today0 = data.forecast?.days?.[0];
  const u = unit === 'F' ? '°F' : '°C';

  return (
    <div className="glass hero fade-in">
      <div className="hero-top">
        <div className="hero-left">
          <div className="hero-location">📍 Vị trí hiện tại</div>
          <div className="hero-city">{l?.name || '—'}</div>
          <div className="hero-country">{[l?.region, l?.country].filter(Boolean).join(', ')}</div>
        </div>
        <div className="hero-time">
          <div className="hero-date">
            {l?.localtime ? new Date(l.localtime).toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' }) : ''}
          </div>
          <div>{l?.localtime ? new Date(l.localtime).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) : ''}</div>
        </div>
      </div>

      <div className="hero-main">
        <div className="hero-temp">{temp(c?.tempC, unit)}°</div>
        <div className="hero-icon-wrap">{weatherIcon(c?.condition?.code, c?.isDay)}</div>
        <div className="hero-right">
          <div className="hero-condition">{c?.condition?.text || '—'}</div>
          <div className="hero-feels">Cảm giác {temp(c?.feelslikeC, unit)}{u}</div>
          <div className="hero-hi-lo">
            ↑ {temp(today0?.day?.maxTempC, unit)}{u}&nbsp;↓ {temp(today0?.day?.minTempC, unit)}{u}
          </div>
        </div>
      </div>

      <div className="hero-stats">
        {[
          { val: `${c?.humidity ?? '—'}%`,                                   lbl: 'Độ ẩm' },
          { val: `${c?.windKph != null ? c.windKph.toFixed(1) : '—'} km/h`, lbl: 'Gió' },
          { val: `${c?.uv ?? '—'}`,                                          lbl: 'UV' },
          { val: `${c?.precipMm != null ? c.precipMm : '—'} mm`,            lbl: 'Mưa' },
        ].map((s, i) => (
          <div key={i} className="hero-stat">
            <div className="hero-stat-val">{s.val}</div>
            <div className="hero-stat-lbl">{s.lbl}</div>
          </div>
        ))}
      </div>
    </div>
  );
}