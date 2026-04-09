import { useEffect, useRef, useState } from 'react';

const THRESHOLD = 70; // px kéo để trigger

export default function PullToRefresh({ onRefresh, children }) {
  const [pullY, setPullY] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const startY = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onTouchStart = (e) => {
      // Only trigger when scrolled to top
      if (window.scrollY === 0) {
        startY.current = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e) => {
      if (startY.current === null || refreshing) return;
      const deltaY = e.touches[0].clientY - startY.current;
      if (deltaY > 0 && window.scrollY === 0) {
        e.preventDefault();
        setPullY(Math.min(deltaY * 0.5, THRESHOLD + 20));
      }
    };

    const onTouchEnd = async () => {
      if (pullY >= THRESHOLD) {
        setRefreshing(true);
        setPullY(THRESHOLD);
        await onRefresh();
        setRefreshing(false);
      }
      setPullY(0);
      startY.current = null;
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd);

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, [pullY, refreshing, onRefresh]);

  const progress = Math.min(pullY / THRESHOLD, 1);
  const triggered = pullY >= THRESHOLD;

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      {/* Pull indicator */}
      <div
        className="ptr-indicator"
        style={{
          transform: `translateY(${pullY - 44}px)`,
          opacity: progress,
          pointerEvents: 'none',
        }}
      >
        {refreshing ? (
          <div className="ptr-spinner" />
        ) : (
          <svg
            width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2"
            style={{
              transform: `rotate(${triggered ? 180 : progress * 160}deg)`,
              transition: 'transform .2s',
              color: triggered ? 'var(--accent)' : 'var(--text-muted)',
            }}
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        )}
      </div>

      {/* Content shift down when pulling */}
      <div style={{ transform: `translateY(${pullY}px)`, transition: pullY === 0 ? 'transform .3s ease' : 'none' }}>
        {children}
      </div>
    </div>
  );
}