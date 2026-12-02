import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../dist/", import.meta.url);
test("la livraison V2 contient les fondations PWA", async () => {
  const manifest = JSON.parse(await readFile(new URL("manifest.webmanifest", root), "utf8"));
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.lang, "fr");
  assert.equal(manifest.icons.length, 4);
  assert.ok(manifest.icons.some((icon) => icon.type === "image/png"));
  const html = await readFile(new URL("index.html", root), "utf8");
  const worker = await readFile(new URL("sw.js", root), "utf8");
  assert.match(html, /manifest\.webmanifest/);
  assert.match(html, /serviceWorker\.register/);
  assert.match(worker, /caches\.open/);
  assert.match(worker, /self\.clients\.claim/);
});
