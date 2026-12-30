import { readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

// All site and installation icons are derived from the approved SVG.
const source = readFileSync(new URL("../src/assets/icon-2027-steelslayer.svg", import.meta.url), "utf8");
writeFileSync(new URL("../dist/favicon.svg", import.meta.url), source);

function render(filename, size, maskable = false) {
  // Preserve the full approved icon normally. For maskable icons, use an
  // opaque graphite canvas and fit the complete artwork inside the safe zone.
  const svg = maskable
    ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><rect width="512" height="512" fill="#121212"/><g transform="translate(51.2 51.2) scale(.8)">${source}</g></svg>`
    : source;
  const png = new Resvg(svg, { fitTo: { mode: "width", value: size } })
    .render().asPng();
  writeFileSync(new URL("../dist/" + filename, import.meta.url), png);
  console.log("Generated dist/" + filename);
}
render("icon-192.png", 192);
render("icon-512.png", 512);
render("icon-maskable-512.png", 512, true);
render("apple-touch-icon.png", 180);
