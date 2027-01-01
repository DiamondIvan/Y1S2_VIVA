export default function AlbumList({ albums }) {
  return albums.map(
    ({ title, slug, photos, category, description, year }, i) => {
      const href = slug + ".html";
      const cover = photos[0];
      return (
        <article key={slug} className="spread" data-reveal="">
          <a className="cover" href={href}>
            <img
              src={cover.src.replace("w=1920&q=85", "w=1280&q=82")}
              alt={cover.alt}
              width="1280"
              height="850"
              loading="lazy"
              decoding="async"
            />
          </a>
          <div>
            <p className="eyebrow">
              {String(i + 1).padStart(2, "0")} · {category}
            </p>
            <h2>
              <a href={href}>{title}</a>
            </h2>
            <p>{description}</p>
            <p className="metadata">
              {year} · {photos.length}{" "}
              {photos.length === 1 ? "photograph" : "photographs"}
            </p>
            <a className="text-link" href={href}>
              View album ↗
            </a>
          </div>
        </article>
      );
    },
  );
}
