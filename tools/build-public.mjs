// SPDX-License-Identifier: MIT OR Apache-2.0

import { execFileSync } from "node:child_process";
import { cp, readFile, readdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { verifyWebMcpCoverage, verifyTopics } from "./verify-topics.mjs";
import { renderNewsEdition } from "./render-news-edition.mjs";
import { glossaryBundle, glossaryPage, loadGlossary, verifyGlossaryIndexes } from "./glossary.mjs";
import { loadFaq, writeFaqContent } from "./render-faq.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const engine = resolve(root, process.env.SORANE_SITES_REPO || "../sites-pqc-cms");
const mark = resolve(root, process.env.SORANE_MARK_REPO || "../mark");
const cli = join(engine, "packages/cli/src/main.ts");
const engineModule = (path) => import(pathToFileURL(join(engine, path)).href);
const env = { ...process.env, SORANE_MARKUP_BIN: process.env.SORANE_MARKUP_BIN || join(mark, "target/debug/sorane-render") };
const run = (...args) => execFileSync(process.execPath, args, { cwd: root, stdio: "inherit", env });

run("tools/render-catalog.mjs");
const faq = await loadFaq();
const terms = await loadGlossary(root, engineModule);
await writeFaqContent(faq, terms);
run(cli, "validate", "--cwd", root);
run(cli, "build", "--cwd", root, "--clean");

const feed = JSON.parse(await readFile(new URL("../data/news-feed.json", import.meta.url), "utf8"));
const outDir = join(root, "dist");
const { loadSoraneConfig } = await engineModule("packages/cli/src/config-load.ts");
const config = loadSoraneConfig(root);
await verifyGlossaryIndexes(outDir, terms, faq);
await verifyTopics(outDir, config.build.topics, feed, faq, terms);
const { extendWebMcpLists, webMcpGeneratedList } = await engineModule("packages/core/src/webmcp-lists.ts");
const manifestPath = join(outDir, "assets/webmcp-content.json");
const webmcp = JSON.parse(await readFile(manifestPath, "utf8"));
const recentArticles = await renderNewsEdition(outDir, engine, config.site, feed, faq, terms, (url, sections) => {
  extendWebMcpLists(webmcp, url, sections.map(({ id, title, html }) => webMcpGeneratedList(html, title, id)));
});
await writeFile(manifestPath, JSON.stringify(webmcp) + "\n");
await verifyWebMcpCoverage(outDir, config.site.base_url, webmcp);
const indexPath = join(outDir, "assets/search-index.json");
const index = JSON.parse(await readFile(indexPath, "utf8"));
const { indexPublicNavigation } = await engineModule("packages/search/src/index.ts");
indexPublicNavigation(index, webmcp.pages, config.build.security?.search_snippet_only);
index.faq_ranker = "pqc-faq-ranker.mjs";
const searchable = new Set(index.chunks.map(chunk => chunk.url));
const uncovered = webmcp.pages.filter(page => !searchable.has(page.url));
if (uncovered.length) throw new Error("WebMCP pages missing from search: " + uncovered.map(page => page.url).join(", "));
await writeFile(indexPath, JSON.stringify(index) + "\n");

await cp(join(engine, "faq/static/related-search.mjs"), join(root, "dist/assets/faq-related-search.mjs"));
await cp(join(mark, "assets/sorane-mark.css"), join(root, "dist/assets/sorane-mark.css"));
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

// Assemble the offline pack after rewriting the site pages.
const { emitPwaAssets } = await engineModule("packages/core/src/pwa.ts");
emitPwaAssets(outDir, config, [
  "search.html",
  glossaryPage,
  glossaryBundle,
  ...(await readdir(join(outDir, "topics"))).filter(name => name.endsWith(".html")).map(name => "topics/" + name),
  ...[...terms.values()].map(({ slug }) => slug + ".html"),
  "assets/faq-related-search.mjs",
  "assets/pqc-faq-ranker.mjs",
  "assets/sorane-mark.css",
  "assets/ai-labels/fully-generated.svg",
  "assets/ai-labels/partially-modified.svg",
  "assets/ai-labels/basic.svg",
  "data/pqc-faq.json",
  ...(feed.feature?.artwork?.src ? [feed.feature.artwork.src] : []),
  ...recentArticles,
]);
