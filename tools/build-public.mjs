import { execFileSync } from "node:child_process";
import { cp, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { renderNewsEdition } from "./render-news-edition.mjs";
import { loadFaq, writeFaqContent } from "./render-faq.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const engine = resolve(root, process.env.SORANE_SITES_REPO || "../sites-pqc-cms");
const cli = join(engine, "packages/cli/src/main.ts");
const run = (...args) => execFileSync(process.execPath, args, { cwd: root, stdio: "inherit" });

run("tools/render-catalog.mjs");
const faq = await loadFaq();
await writeFaqContent(faq);
run(cli, "validate", "--cwd", root);
run(cli, "build", "--cwd", root, "--clean");

const feed = JSON.parse(await readFile(new URL("../data/news-feed.json", import.meta.url), "utf8"));
await renderNewsEdition(join(root, "dist"), engine, feed, faq);

await cp(join(engine, "faq/static/related-search.mjs"), join(root, "dist/assets/faq-related-search.mjs"));
await writeFile(new URL("../dist/data/pqc-faq.json", import.meta.url), JSON.stringify(faq.data, null, 2) + "\n");

// The engine's default template lives in the separate soraneSites checkout.
await cp(join(engine, "templates/default/assets/ai-labels"), join(root, "dist/assets/ai-labels"), { recursive: true });

// soraneSites keeps these asset filenames stable, including its search index.
const headersPath = new URL("../dist/_headers", import.meta.url);
const headers = await readFile(headersPath, "utf8");
await writeFile(headersPath, headers.replace(
  "Cache-Control: public, max-age=31536000, immutable",
  "Cache-Control: public, max-age=0, must-revalidate",
));

await writeFile(new URL("../dist/_redirects", import.meta.url), [
  "/ /index.html 200",
  "/archive /archive/ 308",
  "/archive/ /archive/index.html 200",
  "",
].join("\n"));
