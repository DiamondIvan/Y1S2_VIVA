import { albums, categories } from "../data/albums";
import AlbumList from "../components/AlbumList";

export default function Portfolio({ category }) {
  const visible = albums.filter(
    (album) => !category || category === album.category,
  );
  return (
    <section className="wrap section page-head">
      <p className="eyebrow">Photography</p>
      <h1>{category || "Portfolio"}</h1>
      <nav className="filters" aria-label="Photography categories">
        {Object.entries({ All: "portfolio", ...categories }).map(
          ([name, slug]) => (
            <a
              key={slug}
              href={slug + ".html"}
              aria-current={(category || "All") === name ? "page" : undefined}
            >
              {name}
            </a>
          ),
        )}
      </nav>
      {visible.length ? (
        <div className="album-grid">
          <AlbumList albums={visible} />
        </div>
      ) : (
        <p className="muted empty">
          No projects have been published in this collection yet.
        </p>
      )}
    </section>
  );
}
