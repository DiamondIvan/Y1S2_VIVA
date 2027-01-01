export default function PhotoCard({ photo, active, toggle, open }) {
  function preview(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    open(event.currentTarget);
  }
  return (
    <figure data-reveal="">
      <a
        className="photo-trigger"
        href={open ? photo.src : photo.album}
        onClick={open ? preview : undefined}
      >
        <img src={photo.src} alt={photo.alt} loading="lazy" />
      </a>
      <figcaption>
        <span>{open ? photo.caption : photo.title}</span>
        <button
          type="button"
          className="favorite-button"
          aria-pressed={active}
          aria-label={active ? "Remove from favourites" : "Save to favourites"}
          onClick={() => toggle(photo)}
        >
          {active ? "♥" : "♡"}
        </button>
      </figcaption>
    </figure>
  );
}
