# Galleroid

A React photography portfolio written in JavaScript and JSX. The build creates one static page per URL and adds the interactive controls with React. Existing bookmarks keep working.

## Run locally

Use Node.js 22 or newer. In PowerShell, run `npm.cmd ci` once after a fresh checkout, then `npm.cmd run dev`. Open http://127.0.0.1:5173 and refresh after edits.

Run `npm.cmd test` to build and check the site. For a standalone copy, run `npm.cmd run build` and open dist/index.html. The browser may isolate settings and favourites across individual local files. The demo images and Google Fonts require internet access.

## Where to edit

| Location | Purpose |
| --- | --- |
| src/pages/Home.jsx | Homepage and headline |
| src/pages/Portfolio.jsx and Album.jsx | Category and album layouts |
| src/pages/Contact.jsx | Email address and inquiry form |
| src/components/Layout.jsx | Shared navigation, theme and footer |
| src/components/Viewer.jsx | Polaroid viewer, slideshow, zoom and swipe |
| src/data/albums.js | Album metadata, category links and photographs |
| src/styles/ | Main and responsive CSS |
| public/images/ | Published photos and background illustration |
| src/App.jsx | Page names and URLs |
| scripts/ and tests/ | Build, preview and automated checks |

The dist folder is generated. Edit the source files above. GitHub Pages publishes dist after checks pass on main.

## Add a photograph

Place a web-ready JPEG or WebP in public/images/albums. Add an object to the appropriate photos list in src/data/albums.js.

```js
{
  id: "after-hours/sunset.jpg",
  src: "images/albums/sunset.jpg",
  alt: "Sunset over the hills",
  caption: "Evening walk"
},
```

Use a unique, stable ID for each photo. The first picture is the cover. Album counts and category listings update automatically. Only place publishable images in public.

## Local backups

The backups folder is excluded from Git and deployment. Extract Galleroid-HTML.zip into a separate empty directory to restore the HTML version.
