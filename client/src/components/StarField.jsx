import { useRef } from 'react';

export default function StarField() {
  const stars = useRef([]);
  if (!stars.current.length) {
    for (let i = 0; i < 80; i++) {
      stars.current.push({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 1.8 + 0.4,
        lo: (Math.random() * 0.2 + 0.05).toFixed(2),
        hi: (Math.random() * 0.6 + 0.3).toFixed(2),
        d: (Math.random() * 4 + 2).toFixed(1) + 's',
        delay: (Math.random() * 5).toFixed(1) + 's',
      });
    }
  }
  return (
    <div className="sky-bg">
      {stars.current.map((s, i) => (
        <div
          key={i}
          className="star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            '--d': s.d,
            '--lo': s.lo,
            '--hi': s.hi,
            animationDelay: s.delay,
            opacity: s.lo,
          }}
        />
      ))}
    </div>
  );
}