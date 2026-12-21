const lines = [
  { text: "Turn every", accent: false },
  { text: "chat into", accent: false },
  { text: "a customer.", accent: true },
];

/**
 * M-1: masked line reveal, CSS-only, so the LCP headline never waits for JS.
 * Reduced motion is handled by the global override in globals.css.
 */
export function HeroHeadline() {
  return (
    <h1 id="hero-title" className="display display-xl">
      {lines.map((l, i) => (
        <span key={l.text} className="block overflow-hidden pb-[0.04em]">
          <span
            className={`line-reveal block ${l.accent ? "text-vermilion" : ""}`}
            style={{ animationDelay: `${50 + i * 80}ms` }}
          >
            {l.text}
          </span>
        </span>
      ))}
    </h1>
  );
}
