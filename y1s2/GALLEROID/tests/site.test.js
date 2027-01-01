import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { JSDOM } from "jsdom";
import { albums, categories } from "../src/data/albums.js";
const read = (file) => readFileSync("dist/" + file, "utf8");
const files = readdirSync("dist").filter((file) => file.endsWith(".html"));
const wait = () => new Promise((resolve) => setTimeout(resolve, 60));

test("Every page renders with its own content and working local links", () => {
  assert.ok(
    files.length >= 11 + albums.length + Object.keys(categories).length,
  );
  for (const file of files) {
    const dom = new JSDOM(read(file));
    const doc = dom.window.document;
    assert.equal(doc.querySelectorAll("main h1").length, 1, file);
    assert.ok(doc.title.includes("Galleroid"));
    for (const el of doc.querySelectorAll("[src],[href]")) {
      const path = el.getAttribute("src") || el.getAttribute("href");
      if (path.startsWith("#")) assert.ok(doc.querySelector(path), file + path);
      else if (!path.startsWith("https:"))
        assert.ok(existsSync("dist/" + path), file + " " + path);
    }
    dom.window.close();
  }
});

async function load(file, prints = "[]") {
  const dom = new JSDOM(read(file), {
    url: "https://example.org/" + file,
    runScripts: "outside-only",
  });
  const w = dom.window;
  w.matchMedia = () => ({ matches: true });
  w.HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  w.HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new w.Event("close"));
  };
  w.localStorage.setItem("galleroid-prints", prints);
  const errors = [];
  w.addEventListener("error", (event) => errors.push(event.message));
  w.eval(read("app.js"));
  await wait();
  assert.deepEqual(errors, []);
  return w;
}
test("Home, menu and theme", async () => {
  const w = await load("index.html"),
    doc = w.document;
  assert.ok(doc.querySelector("h1").textContent.trim());
  assert.equal(doc.querySelectorAll(".spread").length, albums.length);
  doc.querySelector(".menu-button").click();
  assert.ok(doc.querySelector("#site-menu").open);
  doc.querySelector(".theme-toggle").click();
  await wait();
  assert.equal(doc.documentElement.dataset.theme, "dark");
  w.close();
});
test("View, advance, zoom, save, and remove a photograph", async () => {
  const album = albums[0];
  const file = album.slug + ".html";
  const w = await load(file),
    doc = w.document;
  doc.querySelector(".photo-trigger").click();
  await wait();
  assert.ok(doc.querySelector(".lightbox").open);
  doc.querySelector('[aria-label="Next photograph"]').click();
  await wait();
  assert.equal(
    doc.querySelector(".instant img").alt,
    (album.photos[1] ?? album.photos[0]).alt,
  );
  doc
    .querySelector(".instant img")
    .dispatchEvent(new w.MouseEvent("dblclick", { bubbles: true }));
  await wait();
  assert.ok(doc.querySelector(".zoomed"));
  doc.querySelector(".lightbox .dialog-close").click();
  await wait();
  assert.equal(doc.querySelector(".lightbox"), null);
  doc.querySelector(".favorite-button").click();
  const prints = w.localStorage.getItem("galleroid-prints");
  w.close();
  const saved = await load("favorites.html", prints);
  assert.equal(
    saved.document.querySelector("#favorites a").getAttribute("href"),
    file,
  );
  saved.document.querySelector(".favorite-button").click();
  await wait();
  assert.ok(saved.document.querySelector(".empty"));
  saved.close();
});
