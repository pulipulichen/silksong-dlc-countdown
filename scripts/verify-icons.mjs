import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

const manifest = JSON.parse(readFileSync("dist/manifest.webmanifest", "utf8"));
const source = readFileSync("src/assets/icon-2027-steelslayer.svg", "utf8");
assert.equal(
  readFileSync("dist/favicon.svg", "utf8"),
  source,
  "favicon must match the approved SVG",
);
const expected = [
  ["icon-192.png", 192, "any"],
  ["icon-512.png", 512, "any"],
  ["icon-maskable-512.png", 512, "maskable"],
  ["apple-touch-icon.png", 180, null],
];
for (const [filename, size, purpose] of expected) {
  const png = readFileSync("dist/" + filename);
  assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  assert.equal(png.readUInt32BE(16), size, filename + " width");
  assert.equal(png.readUInt32BE(20), size, filename + " height");
  if (purpose !== "maskable") {
    const rendered = new Resvg(source, { fitTo: { mode: "width", value: size } }).render().asPng();
    assert.deepEqual(png, rendered, filename + " must be rendered from the approved SVG");
  }
  if (purpose) {
    assert(manifest.icons.some(icon => icon.src === "./" + filename &&
      icon.sizes === size + "x" + size && icon.type === "image/png" &&
      icon.purpose === purpose), filename + " manifest entry");
  }
}
assert(readFileSync("dist/index.html", "utf8").includes('apple-touch-icon.png'));
console.log("Verified PNG signatures, dimensions, and installation icon references");
