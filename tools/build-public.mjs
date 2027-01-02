// SPDX-License-Identifier: MIT OR Apache-2.0

import { execFileSync } from "node:child_process";
import { cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { verifyWebMcpCoverage, verifyTopics } from "./verify-topics.mjs";
import { renderCatalog } from "./render-catalog.mjs";
import { renderNewsEdition } from "./render-news-edition.mjs";
import { glossaryBundle, glossaryPage, loadGlossary, verifyGlossaryIndexes } from "./glossary.mjs";
import { loadFaq, writeFaqContent } from "./render-faq.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const engine = resolve(root, process.env.SORANE_SITES_REPO || "../sites");
const mark = resolve(root, process.env.SORANE_MARK_REPO || "../mark");
const cli = join(engine, "packages/cli/src/main.ts");
const engineModule = (path) => import(pathToFileURL(join(engine, path)).href);
const env = { ...process.env, SORANE_MARKUP_BIN: process.env.SORANE_MARKUP_BIN || join(mark, "target/debug/sorane-render") };
const run = (...args) => execFileSync(process.execPath, args, { cwd: root, stdio: "inherit", env });
const runCli = (...args) => run("--conditions=sorane-source", cli, ...args);

const faq = await loadFaq();
const terms = await loadGlossary(root, engineModule);
const { documents } = await renderCatalog({ terms });
await writeFaqContent(faq, terms);
runCli("validate", "--cwd", root);
runCli("build", "--cwd", root, "--clean");

const feed = JSON.parse(await readFile(new URL("../data/news-feed.json", import.meta.url), "utf8"));
const outDir = join(root, "dist");
const { loadSoraneConfig } = await engineModule("packages/cli/src/config-load.ts");
const config = loadSoraneConfig(root);
const manifestPath = join(outDir, "assets/webmcp-content.json");
const indexPath = join(outDir, "assets/search-index.json");
const [webmcp, index] = await Promise.all([
  readFile(manifestPath, "utf8").then(JSON.parse),
  readFile(indexPath, "utf8").then(JSON.parse),
]);
await verifyGlossaryIndexes(outDir, terms, faq, { searchIndex: index, webmcp });
await verifyTopics(outDir, config.build.topics, feed, faq, terms, { searchIndex: index, webmcp, documents });
const { extendWebMcpLists, webMcpGeneratedList } = await engineModule("packages/core/src/webmcp-lists.ts");
const recentArticles = await renderNewsEdition(outDir, engine, config.site, feed, faq, terms, (url, sections) => {
  extendWebMcpLists(webmcp, url, sections.map(({ id, title, html }) => webMcpGeneratedList(html, title, id)));
});
await writeFile(manifestPath, JSON.stringify(webmcp) + "\n");
await verifyWebMcpCoverage(outDir, config.site.base_url, webmcp);
const { indexPublicNavigation } = await engineModule("packages/search/src/index.ts");
indexPublicNavigation(index, webmcp.pages, config.build.security?.search_snippet_only);
index.faq_ranker = "pqc-faq-ranker.mjs";
const searchable = new Set(index.chunks.map(chunk => chunk.url));
const uncovered = webmcp.pages.filter(page => !searchable.has(page.url));
if (uncovered.length) throw new Error("WebMCP pages missing from search: " + uncovered.map(page => page.url).join(", "));
await writeFile(indexPath, JSON.stringify(index) + "\n");

await writeFile(new URL("../dist/data/pqc-faq.json", import.meta.url), JSON.stringify(faq.data, null, 2) + "\n");

// The engine's default template lives in the separate soraneSites checkout.
await cp(join(engine, "templates/default/assets/ai-labels"), join(root, "dist/assets/ai-labels"), { recursive: true });

// soraneSites keeps these asset filenames stable, including its search index.
const headersPath = new URL("../dist/_headers", import.meta.url);
let headers = await readFile(headersPath, "utf8");
headers = headers.replace(
  "Cache-Control: public, max-age=31536000, immutable",
  "Cache-Control: public, max-age=0, must-revalidate",
);
if (!/^  Strict-Transport-Security:.*preload/m.test(headers)) {
  headers = headers.replace(
    /^  Strict-Transport-Security: max-age=\d+; includeSubDomains$/m,
    "  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload",
  );
}
if (!headers.includes("/.well-known/security.txt")) {
  headers = `${headers.trimEnd()}\n\n/.well-known/security.txt\n  Content-Type: text/plain; charset=utf-8\n  Cache-Control: public, max-age=3600\n`;
}
await writeFile(headersPath, headers);

const securityTxtPath = join(outDir, ".well-known/security.txt");
if (!existsSync(securityTxtPath)) {
  await mkdir(join(outDir, ".well-known"), { recursive: true });
  await writeFile(securityTxtPath, [
    "Contact: mailto:security@sorane.dev",
    "Contact: https://github.com/sorane-dev/pqc/security/advisories/new",
    "Preferred-Languages: ja, en",
    "Canonical: https://pqc.sorane.dev/.well-known/security.txt",
    "Policy: https://sorane.dev/security.html",
    "Expires: 2027-06-30T00:00:00Z",
    "",
  ].join("\n"));
}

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
