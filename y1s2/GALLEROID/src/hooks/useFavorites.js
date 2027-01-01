import { useState, useEffect } from "react";
import { albums } from "../data/albums";

function load() {
  try {
    const current = JSON.parse(localStorage.getItem("galleroid-prints"));
    if (Array.isArray(current))
      return current.filter(
        (p) =>
          p &&
          /^[a-z0-9_-]+\.html$/i.test(p.album) &&
          typeof p.src === "string",
      );
    // Support favourites saved before the HTML version.
    const ids = JSON.parse(localStorage.getItem("galleroid-favorites") || "[]");
    return albums.flatMap((album) =>
      album.photos
        .filter((photo) => ids.includes(photo.id))
        .map((photo) => ({
          ...photo,
          album: album.slug + ".html",
          title: album.title,
        })),
    );
  } catch {
    return [];
  }
}

export default function useFavorites() {
  const [saved, setSaved] = useState([]);
  useEffect(() => {
    const refresh = () => setSaved(load());
    refresh();
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  function toggle(photo) {
    const rest = saved.filter((item) => item.id !== photo.id);
    if (rest.length === saved.length) rest.push(photo);
    setSaved(rest);
    try {
      localStorage.setItem("galleroid-prints", JSON.stringify(rest));
    } catch {
      /* Keep the selection in memory when storage is unavailable. */
    }
  }
  return { saved, toggle };
}
