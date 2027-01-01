import AlbumList from "../components/AlbumList";
import { Petals, Introduction } from "../components/HeroEffects";
import { albums } from "../data/albums";
export default function Home() {
  return (
    <>
      <section className="landscape">
        <img
          src="images/backgrounds/spring.webp"
          alt="Vintage film camera and prints under cherry blossoms above a mountain village"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          width="1672"
          height="941"
        />
        <Petals />
        <div className="wrap opening">
          <h1>
            Hey Angel,
            <br />
            look at you beautiful,
            <br />
            <em>beautiful</em> as always
          </h1>
          <Introduction text="A photography diary from Kuala Lumpur. Portraits, places and the little moments I want to remember." />
          <div className="actions">
            <a className="button" href="portfolio.html">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="3"></rect>
                <circle cx="8" cy="9" r="1.5"></circle>
                <path d="m3 18 5-5 3 3 5-6 6 7"></path>
              </svg>
              Explore portfolio
            </a>
            <a className="button soft" href="#albums">
              Featured albums ↓
            </a>
          </div>
          <div className="categories">
            <a href="portfolio-street.html">Street</a>
            <a href="portfolio-portrait.html">Portrait</a>
            <a href="portfolio-landscape-nature.html">Landscape &amp; Nature</a>
          </div>
        </div>
      </section>
      <section className="wrap section" id="albums">
        <div className="center" data-reveal="">
          <p className="eyebrow">Featured albums</p>
          <h2>
            Stories in <em>frames</em>.
          </h2>
        </div>

        <AlbumList albums={albums} />
      </section>
      <section className="closing section center" data-reveal="">
        <p className="eyebrow">About Galleroid</p>
        <h2>
          Behind the <em>camera</em>.
        </h2>
        <p>
          Galleroid is a photography portfolio exploring the relationship
          between light, place, and people.
        </p>
        <div className="actions">
          <a className="button" href="contact.html">
            Get in touch ↗
          </a>
          <a className="text-link" href="about.html">
            About me →
          </a>
        </div>
      </section>
    </>
  );
}
