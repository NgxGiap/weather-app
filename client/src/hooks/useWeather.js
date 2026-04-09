import { useState, useCallback } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE_URL;

export default function useWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchWeather = useCallback(async (endpoint) => {
    setLoading(true);
    setError(null);
    try {
      const r = await fetch(`${API_BASE}/${endpoint}`);
      const d = await r.json();
      if (!r.ok || !d.success) throw new Error(d.error?.message || 'Không thể tải dữ liệu');
      setWeather(d.data);
      setLastUpdated(new Date());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAuto = useCallback(() => fetchWeather('full?q=auto:ip&days=3'), [fetchWeather]);
  const fetchByLocation = useCallback((q) => fetchWeather(`full?q=${encodeURIComponent(q)}&days=3`), [fetchWeather]);

  return { weather, loading, error, lastUpdated, fetchAuto, fetchByLocation };
}