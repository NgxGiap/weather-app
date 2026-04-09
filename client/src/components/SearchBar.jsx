import { useState, useEffect, useRef, useCallback } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE_URL;

export default function SearchBar({ onSelect }) {
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const debounceRef = useRef();
  const wrapRef = useRef();

  const search = useCallback(async (val) => {
    if (!val.trim() || val.length < 2) { setResults([]); return; }
    try {
      const r = await fetch(`${API_BASE}/search?q=${encodeURIComponent(val)}`);
      const d = await r.json();
      if (d.success && d.data) setResults(d.data);
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => search(q), 300);
  }, [q, search]);

  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="search-wrap" ref={wrapRef}>
      <span className="search-icon">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
      </span>
      <input
        className="search-bar"
        placeholder="Tìm kiếm thành phố..."
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
      />
      {q && (
        <button className="search-clear" onClick={() => { setQ(''); setResults([]); }}>×</button>
      )}
      {open && results.length > 0 && (
        <div className="search-dropdown">
          {results.map((item, i) => (
            <div
              key={i}
              className="search-item"
              onClick={() => {
                onSelect(item.name || `${item.lat},${item.lon}`);
                setQ(item.name || '');
                setOpen(false);
              }}
            >
              <span>📍</span>
              <div>
                <div>{item.name}</div>
                <div className="search-item-region">
                  {[item.region, item.country].filter(Boolean).join(', ')}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}