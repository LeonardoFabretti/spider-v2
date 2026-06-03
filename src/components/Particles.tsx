export function Particles() {
  const dots = Array.from({ length: 60 });
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {dots.map((_, i) => {
        const size = Math.random() * 3 + 1;
        const left = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = Math.random() * 3 + 2;
        const colors = ["oklch(0.7 0.28 20)", "oklch(0.8 0.2 350)", "oklch(0.95 0.05 60)"];
        const color = colors[i % colors.length];
        return (
          <span
            key={i}
            className="twinkle absolute rounded-full"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              top: `${Math.random() * 100}%`,
              background: color,
              boxShadow: `0 0 ${size * 4}px ${color}`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          />
        );
      })}
    </div>
  );
}

export function FloatingHearts() {
  const hearts = Array.from({ length: 18 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 6;
        const duration = Math.random() * 6 + 6;
        const size = Math.random() * 18 + 10;
        return (
          <span
            key={i}
            className="float-up absolute"
            style={{
              left: `${left}%`,
              fontSize: size,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              filter: "drop-shadow(0 0 8px oklch(0.7 0.28 20 / 0.8))",
            }}
          >
            ❤️
          </span>
        );
      })}
    </div>
  );
}