import { useState, useEffect, useCallback } from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import useWeather from './hooks/useWeather';
import StarField from './components/StarField';
import SearchBar from './components/SearchBar';
import FavouritesBar from './components/FavouritesBar';
import HeroCard from './components/HeroCard';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import WeatherHighlights from './components/WeatherHighlights';
import AstronomyCard from './components/AstronomyCard';
import WeatherMap from './components/WeatherMap';
import PullToRefresh from './components/PullToRefresh';
import './App.css';

function WeatherApp() {
  const { weather, loading, error, fetchAuto, fetchByLocation } = useWeather();
  const { unit, toggleUnit, addFavourite, isFavourite } = useAppContext();
  const [loc, setLoc] = useState(null);

  useEffect(() => { fetchAuto(); }, [fetchAuto]);

  const handleSelect = useCallback((location) => {
    setLoc(location);
    fetchByLocation(location);
  }, [fetchByLocation]);

  const handleAuto = useCallback(() => {
    setLoc(null);
    fetchAuto();
  }, [fetchAuto]);

  const handleRefresh = useCallback(async () => {
    if (loc) await fetchByLocation(loc);
    else await fetchAuto();
  }, [loc, fetchAuto, fetchByLocation]);

  // Add to favourites when weather loads
  const handleAddFav = () => {
    if (!weather?.location) return;
    addFavourite({
      name: weather.location.name,
      country: weather.location.country,
    });
  };

  const currentLocName = weather?.location?.name;
  const alreadyFav = currentLocName ? isFavourite(currentLocName) : false;

  return (
    <>
      <StarField />
      <PullToRefresh onRefresh={handleRefresh}>
        <div className="app">
          {/* ── Top bar ── */}
          <div className="top-bar">
            <div className="logo">sky<span>e</span></div>
            <div className="top-actions">
              {/* C/F toggle */}
              <button className="unit-toggle" onClick={toggleUnit} title="Đổi đơn vị nhiệt độ">
                <span className={unit === 'C' ? 'active' : ''}>°C</span>
                <span className="unit-sep">/</span>
                <span className={unit === 'F' ? 'active' : ''}>°F</span>
              </button>
              {/* Auto location */}
              <button className="auto-btn" onClick={handleAuto}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /><path d="M4.93 4.93a10 10 0 0 0 0 14.14" />
                </svg>
                <span className="auto-btn-label">Vị trí</span>
              </button>
            </div>
          </div>

          {/* ── Search ── */}
          <SearchBar onSelect={handleSelect} />

          {/* ── Favourites ── */}
          <FavouritesBar onSelect={handleSelect} />

          {/* ── Loading ── */}
          {loading && (
            <div className="glass state-card">
              <div className="spinner" />
              <div className="state-msg">Đang tải dữ liệu thời tiết…</div>
            </div>
          )}

          {/* ── Error ── */}
          {error && !loading && (
            <div className="glass state-card">
              <div className="state-icon">⚠️</div>
              <div style={{ marginBottom: '8px', fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                Không tải được dữ liệu
              </div>
              <div className="state-msg">{error}</div>
              <button className="retry-btn" onClick={handleRefresh}>Thử lại</button>
            </div>
          )}

          {/* ── Main content ── */}
          {!loading && !error && weather && (
            <>
              {/* Hero + favourite button */}
              <div style={{ position: 'relative' }}>
                <HeroCard data={weather} unit={unit} />
                <button
                  className={`fav-toggle-btn${alreadyFav ? ' active' : ''}`}
                  onClick={handleAddFav}
                  title={alreadyFav ? 'Đã lưu' : 'Lưu yêu thích'}
                >
                  {alreadyFav ? '★' : '☆'}
                </button>
              </div>

              {/* Last updated */}
              {/* {lastUpdated && (
                <div className="last-updated">
                  Cập nhật lúc {lastUpdated.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </div>
              )} */}

              <HourlyForecast data={weather} unit={unit} />
              <DailyForecast data={weather} unit={unit} />
              <WeatherHighlights data={weather} unit={unit} />
              <AstronomyCard data={weather} />
              <WeatherMap data={weather} />
            </>
          )}

          <div className="footer-note">SKYE WEATHER · DỮ LIỆU TỪ WEATHERAPI.COM</div>
        </div>
      </PullToRefresh>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <WeatherApp />
    </AppProvider>
  );
}