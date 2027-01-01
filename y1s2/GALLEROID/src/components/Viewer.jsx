import { useEffect, useRef, useState } from "react";

export default function Viewer({ album, start, close }) {
  const dialog = useRef(null),
    image = useRef(null),
    touch = useRef(null);
  const [index, setIndex] = useState(start.index);
  const [playing, setPlaying] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const photo = album.photos[index],
    count = album.photos.length;
  function move(step) {
    setZoomed(false);
    setIndex((i) => (i + step + count) % count);
  }
  useEffect(() => {
    dialog.current.showModal();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = start.trigger.getBoundingClientRect(),
      to = image.current.getBoundingClientRect();
    if (to.width && to.height)
      image.current.animate(
        [
          {
            transform: `translate(${from.left + from.width / 2 - to.left - to.width / 2}px,${from.top + from.height / 2 - to.top - to.height / 2}px) scale(${Math.min(from.width / to.width, from.height / to.height)})`,
            opacity: 0.65,
          },
          { transform: "none", opacity: 1 },
        ],
        { duration: 380, easing: "cubic-bezier(.22,1,.36,1)" },
      );
  }, [start]);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      if (!document.hidden) move(1);
    }, 5000);
    return () => clearInterval(timer);
  }, [playing, count]);
  function swipe(event) {
    const first = touch.current,
      last = event.changedTouches[0];
    if (zoomed || !first || !last) return;
    const dx = last.clientX - first.clientX;
    if (
      Math.abs(dx) > 55 &&
      Math.abs(dx) > Math.abs(last.clientY - first.clientY) * 1.3
    )
      move(dx > 0 ? -1 : 1);
  }
  return (
    <dialog
      className="lightbox"
      ref={dialog}
      aria-label="Fullscreen photograph"
      onClose={() => {
        close();
        start.trigger.focus();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
      onKeyDown={(e) => {
        if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          move(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      onTouchStart={(e) => {
        touch.current = e.touches.length === 1 ? e.touches[0] : null;
      }}
      onTouchEnd={swipe}
    >
      <button
        className="dialog-close"
        onClick={() => dialog.current.close()}
        aria-label="Close photograph"
      >
        ×
      </button>
      <figure className="instant">
        <div>
          <img
            ref={image}
            src={photo.src}
            alt={photo.alt}
            className={zoomed ? "zoomed" : ""}
            onDoubleClick={() => setZoomed(!zoomed)}
          />
        </div>
        <figcaption aria-live="polite">
          {index + 1} / {count} · {photo.caption || album.title}
        </figcaption>
      </figure>
      <div className="viewer-controls">
        <button onClick={() => move(-1)} aria-label="Previous photograph">
          ←
        </button>
        <button onClick={() => move(1)} aria-label="Next photograph">
          →
        </button>
        <button onClick={() => setPlaying(!playing)}>
          {playing ? "Pause" : "Play"}
        </button>
      </div>
    </dialog>
  );
}
