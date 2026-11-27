// Serves the static build (out/) on a free local port, for the end-to-end scripts.
import { createServer } from "node:http";
import { readdir, readFile, stat } from "node:fs/promises";
import { extname, join } from "node:path";

const ROOT = new URL("../out/", import.meta.url).pathname;
/** What the build is made from: a change here that is newer than out/ means out/ is stale. */
const BUILT_FROM = ["../src/", "../public/"].map((folder) => new URL(folder, import.meta.url).pathname);
const TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

/** When the newest non-test file under a folder was last changed. */
async function newestChange(folder) {
  const entries = await readdir(folder, { recursive: true, withFileTypes: true });
  const files = entries.filter((entry) => entry.isFile() && !entry.name.includes(".test."));
  const times = await Promise.all(files.map(async (file) => (await stat(join(file.parentPath, file.name))).mtimeMs));
  return Math.max(0, ...times);
}

/** A failed build leaves the old out/ in place, and a test against it passes for the wrong code. */
async function assertFreshBuild() {
  const built = (await stat(join(ROOT, "index.html")).catch(() => null))?.mtimeMs ?? 0;
  const changed = Math.max(...(await Promise.all(BUILT_FROM.map(newestChange))));
  if (changed > built) throw new Error("out/ is older than the source (or missing): run `npm run build` first");
}

export async function serve() {
  await assertFreshBuild();
  const server = createServer(async (request, response) => {
    const path = join(ROOT, decodeURIComponent(new URL(request.url, "http://x").pathname));
    const file = (await stat(path).catch(() => null))?.isDirectory() ? join(path, "index.html") : path;
    const body = await readFile(file).catch(() => null);
    response.writeHead(body ? 200 : 404, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    response.end(body ?? "not found");
  });
  await new Promise((resolve) => server.listen(0, resolve));
  return { url: `http://localhost:${server.address().port}/`, close: () => server.close() };
}
