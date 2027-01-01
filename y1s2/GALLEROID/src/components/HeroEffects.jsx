import { useEffect, useState } from "react";

export function Petals() {
  return (
    <div aria-hidden="true" className="petals">
      {Array.from({ length: 12 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 37) % 99) + "%",
            animationDelay: -i * 2.7 + "s",
            animationDuration: 10 + (i % 6) + "s",
          }}
        />
      ))}
    </div>
  );
}

export function Introduction({ text }) {
  const [length, setLength] = useState(text.length);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let count = 0;
    setLength(0);
    const timer = setInterval(() => {
      setLength(++count);
      if (count >= text.length) clearInterval(timer);
    }, 18);
    return () => clearInterval(timer);
  }, [text]);
  return (
    <p data-copy={text}>
      <span aria-hidden="true">{text.slice(0, length)}</span>
      <span className="screen-reader">{text}</span>
    </p>
  );
}
