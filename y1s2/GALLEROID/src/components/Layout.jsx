import { useEffect, useRef, useState } from "react";
const primary = ["Home", "Portfolio", "Journal", "About"];
const other = ["Contact", "Services", "Gear", "Favourites"];
function link(label) {
  const slug =
    { Home: "index", Favourites: "favorites" }[label] || label.toLowerCase();
  return slug + ".html";
}
export default function Layout({ page, children }) {
  const menu = useRef(null);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    try {
      setDark(localStorage.getItem("galleroid-theme") === "dark");
    } catch {}
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.IntersectionObserver
    )
      return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
    });
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);
  function changeTheme() {
    setDark(!dark);
    try {
      localStorage.setItem("galleroid-theme", dark ? "light" : "dark");
    } catch {}
  }
  function navLink(name) {
    return (
      <a
        key={name}
        href={link(name)}
        aria-current={page + ".html" === link(name) ? "page" : undefined}
      >
        {name}
      </a>
    );
  }
  const logo = (
    <a className="wordmark" href="index.html">
      Galleroid
    </a>
  );
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        {logo}
        <nav aria-label="Main navigation" className="desktop-nav">
          {primary.map(navLink)}
        </nav>
        <div className="header-actions">
          <a className="button" href="contact.html">
            Contact ↗
          </a>
          <button
            className="menu-button"
            aria-label="Menu"
            aria-haspopup="dialog"
            aria-controls="site-menu"
            onClick={() => menu.current.showModal()}
          >
            <span className="menu-lines" aria-hidden="true" />
            <span />
          </button>
        </div>
      </header>
      <dialog
        ref={menu}
        id="site-menu"
        className="menu-dialog"
        aria-label="Site menu"
      >
        <button
          className="dialog-close"
          aria-label="Close menu"
          onClick={() => menu.current.close()}
        >
          ×
        </button>
        <nav aria-label="All pages" onClick={() => menu.current.close()}>
          {[...primary, ...other].map(navLink)}
        </nav>
      </dialog>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div>
          {logo}
          <p>Life, through a different lens.</p>
        </div>
        <div className="footer-links">
          {[
            "Favourites",
            "Services",
            "Gear",
            "Portfolio",
            "Contact",
            "Privacy",
            "Terms",
          ].map(navLink)}
        </div>
        <button
          className="icon-button theme-toggle"
          aria-label="Switch color theme"
          aria-pressed={dark}
          onClick={changeTheme}
        >
          ◐
        </button>
        <small>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
          Galleroid
        </small>
      </footer>
    </>
  );
}
