import { writeFileSync } from "node:fs";
import { renderToString } from "react-dom/server";
import App, { pages } from "../src/App";

for (const [
  page,
  [name, content, description = "Life, through a different lens."],
] of Object.entries(pages)) {
  const title = page === "index" ? name : name + " | Galleroid";
  const html = renderToString(
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          property="og:title"
          content={page === "index" ? "Galleroid" : name}
        />
        <meta property="og:description" content={description} />
        <link rel="stylesheet" href="styles/style.css" />
        <link rel="stylesheet" href="styles/responsive.css" />
        <script defer src="app.js"></script>
      </head>
      <body>
        <div id="root" data-page={page}>
          <App page={page} />
        </div>
      </body>
    </html>,
  );
  writeFileSync("dist/" + page + ".html", "<!doctype html>" + html);
}
