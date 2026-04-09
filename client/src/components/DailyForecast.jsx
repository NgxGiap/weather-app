import weatherIcon from '../utils/weatherIcon';

function temp(c, unit) {
  if (c == null) return '—';
  return unit === 'F' ? Math.round(c * 9/5 + 32) : Math.round(c);
}

export default function DailyForecast({ data, unit = 'C' }) {
  const days = data.forecast?.days || [];
  const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const allTemps = days.flatMap((d) => [d.day?.maxTempC ?? 0, d.day?.minTempC ?? 0]);
  const minT = Math.min(...allTemps);
  const maxT = Math.max(...allTemps);

  return (
    <div className="glass fade-in" style={{ padding: '18px 14px' }}>
      <div className="section-label" style={{ padding: '0 2px' }}>Dự báo {days.length} ngày</div>
      <div className="daily-list">
        {days.map((d, i) => {
          const dt = new Date(d.date);
          const name = i === 0 ? 'Hôm nay' : i === 1 ? 'Ngày mai' : dayNames[dt.getDay()];
          const range = maxT - minT || 1;
          const barW = (((d.day?.maxTempC ?? 0) - minT) / range * 100).toFixed(0);
          return (
            <div key={i} className="day-row">
              <div className="day-name">{name}</div>
              <div className="day-condition">
                <span>{weatherIcon(d.day?.condition?.code)}</span>
                <span className="day-condition-text">{d.day?.condition?.text}</span>
              </div>
              <div className="day-rain-badge">
                {d.day?.dailyChanceOfRain > 0 ? `💧${d.day.dailyChanceOfRain}%` : ''}
              </div>
              <div className="day-temps">
                <span className="day-lo">{temp(d.day?.minTempC, unit)}°</span>
                <div className="day-bar-wrap"><div className="day-bar" style={{ width: `${barW}%` }} /></div>
                <span className="day-hi">{temp(d.day?.maxTempC, unit)}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}