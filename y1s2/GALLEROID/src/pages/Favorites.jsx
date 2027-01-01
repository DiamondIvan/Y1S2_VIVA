import useFavorites from "../hooks/useFavorites";
import PhotoCard from "../components/PhotoCard";
export default function Favorites() {
  const { saved, toggle } = useFavorites();
  return (
    <section className="wrap section page-head">
      <h1>Favourites</h1>
      <p className="lede">Photographs saved on this browser.</p>
      {!saved.length && (
        <p className="empty muted">
          Your favourites will appear here.{" "}
          <a className="text-link" href="portfolio.html">
            Explore the portfolio ↗
          </a>
        </p>
      )}
      <div className="photo-grid masonry" id="favorites">
        {saved.map((photo) => (
          <PhotoCard key={photo.id} active photo={photo} toggle={toggle} />
        ))}
      </div>
    </section>
  );
}
