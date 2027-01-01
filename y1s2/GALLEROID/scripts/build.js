import { build } from "esbuild";
import { cpSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";

mkdirSync("dist", { recursive: true });
cpSync("public", "dist", { recursive: true });
cpSync("src/styles", "dist/styles", { recursive: true });
const common = {
  bundle: true,
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
};
await build({
  ...common,
  entryPoints: ["src/main.jsx"],
  outfile: "dist/app.js",
  minify: true,
});
const renderer = "node_modules/.cache/galleroid/render.cjs";
await build({
  ...common,
  entryPoints: ["scripts/render.jsx"],
  platform: "node",
  packages: "external",
  outfile: renderer,
});
execFileSync(process.execPath, [renderer], {
  stdio: "inherit",
  env: { ...process.env, NODE_ENV: "production" },
});
