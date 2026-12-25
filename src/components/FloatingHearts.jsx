export default function FloatingHearts() {
  // Gentle background hearts — the signature "you found the right place" touch
  const hearts = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    left: (i * 7.3 + 3) % 100,
    delay: (i * 1.7) % 12,
    duration: 14 + (i % 5) * 3,
    size: 12 + (i % 4) * 8,
    char: i % 3 === 0 ? '💛' : i % 3 === 1 ? '🤍' : '💗',
  }))
  return (
    <div className="floating-hearts" aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          style={{
            left: `${h.left}%`,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            fontSize: `${h.size}px`,
          }}
        >
          {h.char}
        </span>
      ))}
    </div>
  )
}
