import Layout from "./components/Layout";
import Home from "./pages/Home";
import Album from "./pages/Album";
import Portfolio from "./pages/Portfolio";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import Gear from "./pages/Gear";
import Journal from "./pages/Journal";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";
import { categories, albums } from "./data/albums";

// Each entry produces a real page so existing links work on static hosting.
export const pages = {
  index: ["Galleroid — Photography Portfolio", <Home />],
  portfolio: ["Portfolio", <Portfolio />],
  favorites: ["Favourites", <Favorites />],
  about: ["About", <About />],
  gear: ["Equipment", <Gear />],
  journal: ["Journal", <Journal />],
  contact: ["Contact", <Contact />],
  services: ["Services", <Services />],
  privacy: ["Privacy", <Privacy />],
  terms: ["Terms", <Terms />],
  404: ["Page not found", <NotFound />],
};
for (const [category, slug] of Object.entries(categories))
  pages[slug] = [category, <Portfolio category={category} />];
for (const album of albums)
  pages[album.slug] = [album.title, <Album album={album} />, album.description];

export default function App({ page }) {
  return <Layout page={page}>{pages[page][1]}</Layout>;
}
