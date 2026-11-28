// Runs after `vite build`: renders <App /> to HTML and injects it into dist/index.html
// so crawlers and link previews get the real content without running JavaScript.
import fs from "node:fs";
import { render } from "./dist-server/entry-server.js";

const file = "dist/index.html";
const html = fs.readFileSync(file, "utf8");
if (!html.includes("<!--app-->")) throw new Error("<!--app--> placeholder missing in dist/index.html");
fs.writeFileSync(file, html.replace("<!--app-->", render()));
fs.rmSync("dist-server", { recursive: true, force: true });
console.log("Prerendered dist/index.html");
