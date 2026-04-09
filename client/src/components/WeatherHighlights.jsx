export default function WeatherHighlights({ data, unit = 'C' }) {
  const c = data.current;
  const uv = c?.uv ?? 0;
  const uvLabel = uv <= 2 ? 'Thấp' : uv <= 5 ? 'Trung bình' : uv <= 7 ? 'Cao' : 'Rất cao';
  const uvPct = Math.min((uv / 11) * 100, 100);

  const dewC = c?.dewpointC ?? (c?.tempC != null ? c.tempC - (100 - (c?.humidity ?? 0)) / 5 : null);
  const dewDisplay = dewC != null
    ? (unit === 'F' ? (dewC * 9/5 + 32).toFixed(1) : dewC.toFixed(1))
    : '—';

  const items = [
    { label: 'Độ ẩm', value: c?.humidity ?? '—', unit: '%', sub: (c?.humidity ?? 0) > 70 ? 'Ẩm ướt' : (c?.humidity ?? 0) > 40 ? 'Thoải mái' : 'Khô' },
    { label: 'Tốc độ gió', value: c?.windKph != null ? c.windKph.toFixed(1) : '—', unit: 'km/h', sub: `Hướng ${c?.windDir ?? '—'}` },
    { label: 'Áp suất', value: c?.pressureMb ?? '—', unit: 'hPa', sub: (c?.pressureMb ?? 0) > 1013 ? 'Cao' : 'Thấp' },
    { label: 'Tầm nhìn', value: c?.visKm ?? '—', unit: 'km', sub: (c?.visKm ?? 0) >= 10 ? 'Tốt' : 'Hạn chế' },
    { label: 'Điểm sương', value: dewDisplay, unit: unit === 'F' ? '°F' : '°C', sub: 'Nhiệt độ sương' },
    { label: 'Chỉ số UV', isUV: true, uv, uvLabel, uvPct },
  ];

  return (
    <div className="fade-in">
      <div className="section-label">Chỉ số thời tiết</div>
      <div className="highlights-grid">
        {items.map((item, i) => (
          <div key={i} className="hi-card">
            <div className="hi-label">{item.label}</div>
            {item.isUV ? (
              <>
                <div className="hi-value">{item.uv}<span className="hi-unit">/ 11</span></div>
                <div className="hi-sub">{item.uvLabel}</div>
                <div className="uv-bar"><div className="uv-dot" style={{ left: `${item.uvPct}%` }} /></div>
              </>
            ) : (
              <>
                <div className="hi-value">{item.value}<span className="hi-unit">{item.unit}</span></div>
                <div className="hi-sub">{item.sub}</div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}