import { useState } from "react";
import { albums } from "../data/albums";
import PhotoCard from "../components/PhotoCard";
import Viewer from "../components/Viewer";
import useFavorites from "../hooks/useFavorites";

export default function Album({ album }) {
  const { saved, toggle } = useFavorites();
  const [viewer, setViewer] = useState(null);
  const next = albums[(albums.indexOf(album) + 1) % albums.length];
  return (
    <section className="wrap section page-head">
      <a className="text-link" href="portfolio.html">
        ← Portfolio
      </a>
      <p className="eyebrow project-label">
        {album.category} / {album.year}
        {album.demo && " / Demo collection"}
      </p>
      <h1>{album.title}</h1>
      <p className="lede">{album.description}</p>
      <div className={"photo-grid " + album.layout}>
        {album.photos.map((photo, index) => (
          <PhotoCard
            key={photo.id}
            photo={{
              ...photo,
              title: album.title,
              album: album.slug + ".html",
            }}
            active={saved.some((p) => p.id === photo.id)}
            toggle={toggle}
            open={(trigger) => setViewer({ index, trigger })}
          />
        ))}
      </div>
      {viewer && (
        <Viewer album={album} start={viewer} close={() => setViewer(null)} />
      )}
      <a className="text-link next-project" href={next.slug + ".html"}>
        Next project · {next.title} ↗
      </a>
    </section>
  );
}
