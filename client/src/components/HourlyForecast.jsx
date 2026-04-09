import weatherIcon from '../utils/weatherIcon';

const parseTime = (str) => {
  if (!str) return null;
  const t = new Date(str.replace(' ', 'T'));
  return isNaN(t) ? null : t;
};

function temp(c, unit) {
  if (c == null) return '—';
  return unit === 'F' ? Math.round(c * 9/5 + 32) : Math.round(c);
}

export default function HourlyForecast({ data, unit = 'C' }) {
  const now = new Date();
  const allHours = (data.forecast?.days || []).flatMap((d) => d.hours || []);
  const upcoming = allHours.filter((h) => {
    const t = parseTime(h.time);
    return t ? t >= new Date(now - 60 * 60 * 1000) : false;
  }).slice(0, 24);

  return (
    <div className="fade-in">
      <div className="section-label">Theo giờ</div>
      <div className="hourly-scroll">
        {upcoming.length === 0 && (
          <div style={{ color: 'var(--text-muted)', fontSize: '13px', padding: '8px 4px' }}>Không có dữ liệu</div>
        )}
        {upcoming.map((h, i) => {
          const t = parseTime(h.time);
          const timeLabel = t ? t.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) : h.time;
          const isCurrent = t && Math.abs(t - now) < 60 * 60 * 1000;
          return (
            <div key={i} className={`hour-card${isCurrent ? ' current' : ''}`}>
              <div className="hour-time">{timeLabel}</div>
              <div className="hour-icon">{weatherIcon(h.condition?.code, h.isDay)}</div>
              <div className="hour-temp">{temp(h.tempC, unit)}°</div>
              {h.chanceOfRain > 0 && <div className="hour-rain">💧{h.chanceOfRain}%</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}