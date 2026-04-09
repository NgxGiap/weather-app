import { useEffect, useRef } from 'react';

export default function WeatherMap({ data }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  const lat = data?.location?.lat;
  const lon = data?.location?.lon;
  const name = data?.location?.name;

  useEffect(() => {
    if (!lat || !lon) return;
    if (typeof window === 'undefined') return;

    // Dynamically load Leaflet CSS + JS once
    const loadLeaflet = async () => {
      if (!document.getElementById('leaflet-css')) {
        const link = document.createElement('link');
        link.id = 'leaflet-css';
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);
      }

      if (!window.L) {
        await new Promise((resolve) => {
          const script = document.createElement('script');
          script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
          script.onload = resolve;
          document.head.appendChild(script);
        });
      }

      const L = window.L;
      if (!mapRef.current) return;

      // Destroy old instance if re-rendering
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }

      const map = L.map(mapRef.current, {
        center: [lat, lon],
        zoom: 8,
        zoomControl: true,
        scrollWheelZoom: false,
        attributionControl: false,
      });

      mapInstance.current = map;

      // Base tile: OpenStreetMap (dark-ish via CartoDB)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png', {
        maxZoom: 14,
      }).addTo(map);

      // Weather overlay: clouds from OpenWeatherMap (free, no key required for tiles)
      L.tileLayer('https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=4c3dbde06ab3c9f0ef5e72571b7e2792', {
        maxZoom: 14,
        opacity: 0.7,
      }).addTo(map);

      // City label overlay
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png', {
        maxZoom: 14,
      }).addTo(map);

      // Marker
      const icon = L.divIcon({
        html: `<div style="background:rgba(90,171,255,0.9);border:2px solid white;border-radius:50%;width:12px;height:12px;box-shadow:0 0 8px rgba(90,171,255,0.8)"></div>`,
        className: '',
        iconSize: [12, 12],
        iconAnchor: [6, 6],
      });

      L.marker([lat, lon], { icon })
        .addTo(map)
        .bindPopup(`<b>${name}</b>`, { className: 'skye-popup' })
        .openPopup();
    };

    loadLeaflet();

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [lat, lon, name]);

  if (!lat || !lon) return null;

  return (
    <div className="glass fade-in">
      <div style={{ padding: '16px 16px 8px' }} className="section-label">Bản đồ thời tiết</div>
      <div
        ref={mapRef}
        style={{ height: '220px', width: '100%', borderRadius: '0 0 16px 16px', overflow: 'hidden' }}
      />
    </div>
  );
}