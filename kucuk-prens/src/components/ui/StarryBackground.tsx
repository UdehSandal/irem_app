/* Yıldızlı gökyüzü arka planı — landing_star_sky.png + animasyonlu büyük yıldızlar */

const BIG_STARS = [
  { x: 10, y: 14, size: 14, delay: 0.3 },
  { x: 82, y: 9,  size: 18, delay: 1.1 },
  { x: 91, y: 58, size: 12, delay: 2.0 },
  { x: 6,  y: 70, size: 10, delay: 0.7 },
  { x: 48, y: 6,  size: 16, delay: 1.6 },
  { x: 70, y: 82, size: 9,  delay: 2.4 },
];

function StarShape({ x, y, size, delay }: { x: number; y: number; size: number; delay: number }) {
  const r = size / 2;
  const ri = r * 0.42;
  const pts = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const rad = i % 2 === 0 ? r : ri;
    return `${r + rad * Math.cos(angle)},${r + rad * Math.sin(angle)}`;
  }).join(' ');

  return (
    <svg
      style={{
        position: 'absolute',
        left: `${x}%`,
        top:  `${y}%`,
        width: size,
        height: size,
        animationDelay: `${delay}s`,
      }}
      className="big-star-svg"
      viewBox={`0 0 ${size} ${size}`}
      aria-hidden="true"
    >
      <polygon points={pts} fill="#ffe8a0" opacity="0.85"/>
    </svg>
  );
}

export default function StarryBackground() {
  return (
    <div className="starry-bg" aria-hidden="true">
      {/* Yıldızlı gökyüzü fotoğrafı */}
      <img
        src="/assets/scenes/landing_star_sky.png"
        alt=""
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: 'center',
        }}
      />
      {/* Animasyonlu büyük 8-köşeli yıldızlar — masalsı hisle kalır */}
      {BIG_STARS.map((s, i) => (
        <StarShape key={i} {...s} />
      ))}
    </div>
  );
}
