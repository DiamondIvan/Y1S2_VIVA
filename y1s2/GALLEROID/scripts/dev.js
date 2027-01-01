import "./build.js";
import { context } from "esbuild";

const server = await context({});
const { port } = await server.serve({
  servedir: "dist",
  host: "127.0.0.1",
  port: 5173,
});
console.log("Galleroid is ready at http://127.0.0.1:" + port + "/");
