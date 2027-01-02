// SPDX-License-Identifier: MIT OR Apache-2.0

import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Check published projections, including the ID of each answer and each document.
export async function verifyTopics(outDir, registry, feed, faq, terms, preloaded = {}) {
  const read = async path => JSON.parse(await readFile(join(outDir, path), "utf8"));
  const { chunks } = preloaded.searchIndex ?? await read("assets/search-index.json");
  const { pages } = preloaded.webmcp ?? await read("assets/webmcp-content.json");
  const documents = Array.isArray(preloaded.documents)
    ? preloaded.documents
    : (preloaded.documents?.documents ?? (await read("../data/documents.json")).documents);
  const ids = new Set(Object.keys(registry));
  const valid = tags => Array.isArray(tags) && tags.length && tags.every(id => ids.has(id))
    && tags.length === new Set(tags).size;
  for (const filter of feed.topics) {
    if (!valid(filter.tags)) throw new Error("Unknown feed tag in " + filter.id);
  }
  const published = new Map(pages.map(page => [page.url, page]));
  const chunksByUrl = new Map();
  for (const chunk of chunks) {
    let list = chunksByUrl.get(chunk.url);
    if (!list) {
      list = [];
      chunksByUrl.set(chunk.url, list);
    }
    list.push(chunk);
  }
  function check(url, anchor, expected) {
    const page = published.get(url);
    const entry = anchor ? page?.sections.find(section => section.id === anchor) : page;
    const tags = entry?.tags;
    const urlChunks = chunksByUrl.get(url) ?? [];
    const hits = anchor ? urlChunks.filter(chunk => chunk.heading_slug === anchor) : urlChunks;
    if (!valid(tags) || (expected && (!valid(expected) || tags.length !== expected.length
      || expected.some(tag => !tags.includes(tag)))) || !hits.length
      || hits.some(hit => tags.some(tag => !hit.tags.split(",").includes(tag)))) {
      throw new Error("Inconsistent topic IDs in search or WebMCP for " + url + (anchor ? "#" + anchor : ""));
    }
  }
  for (const { url, doc_type } of pages) {
    if (doc_type === "article" && url !== "search.html") check(url);
  }
  for (const { slug, concept } of terms.values()) check(slug + ".html", undefined, concept.tags);
  for (const entry of faq.entries.values()) {
    check("faq.html", entry.id, entry.tags);
    const section = published.get("faq.html").sections.find(section => section.id === entry.id);
    if (section.sources?.length !== entry.sources.length || entry.sources.some((id, index) => {
      const source = section.sources[index];
      return source.id !== id || source.resource !== faq.sources.get(id).url;
    })) {
      throw new Error("Missing WebMCP citations for FAQ " + entry.id);
    }
    for (const id of entry.terms ?? []) {
      if (!section.body.includes(`](${terms.get(id).slug}.html)`)) {
        throw new Error("Missing public term link in WebMCP FAQ " + entry.id + ": " + id);
      }
    }
  }
  const tls = published.get("topics/tls.html");
  for (const kind of ["article", "faq", "reference", "glossary-term"]) {
    if (!tls?.sections.some(section => section.id === kind && section.body)) {
      throw new Error("Missing WebMCP TLS topic section: " + kind);
    }
  }
  for (const { id, tags } of documents) check("cms-documents.html", id, tags);
}

// Compare generated navigation and release data after the portal customizes its pages.
export async function verifyWebMcpCoverage(outDir, baseUrl, manifest) {
  const origin = new URL(baseUrl).origin;
  const pathOf = url => new URL(url, baseUrl).pathname;
  const pages = new Map(manifest.pages.map(page => [pathOf(page.url), page]));
  const sitemap = await readFile(join(outDir, "sitemap.xml"), "utf8");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  if (!urls.length) throw new Error("No public sitemap URLs found");
  const missing = urls.filter(url => !pages.has(pathOf(url)));
  if (missing.length) throw new Error("Missing WebMCP pages: " + missing.join(", "));

  const required = [
    ["/index.html", "news-latest", "article"],
    ["/index.html", "news-stories", "article"],
    ["/index.html", "reference-links-title", "standards-map.html"],
    ["/index.html", "reference-links-title", "migration-guide.html"],
    ["/technical-guides.html", "guides-list", "portal-tls.html"],
    ["/events.html", "events-list", "article"],
    ["/faq.html", "faq-sources", "data/pqc-faq.json"],
  ];
  for (const [url, id, target] of required) {
    const section = pages.get(url)?.sections.find(section => section.id === id);
    if (!section?.items.some(({ href }) => target === "article"
      ? pages.get(pathOf(href))?.doc_type === "article" : href === target)) {
      throw new Error(`Missing WebMCP list entries: ${url}#${id}`);
    }
  }
  for (const [url, page] of pages) {
    for (const item of page.items ?? []) {
      const target = new URL(item.href, new URL(url, baseUrl));
      if (target.origin === origin && target.pathname.endsWith(".html") && !pages.has(target.pathname)) {
        throw new Error(`WebMCP list on ${url} links to an uncovered page: ${target.pathname}`);
      }
    }
    if (/^\/(?:archive|tag|page)\//.test(url) || url.endsWith("/glossary/terms/index.html")) {
      if (!page.items?.length) throw new Error("Empty WebMCP navigation list: " + url);
    }
  }
  console.log(`WebMCP coverage: ${urls.length} public sitemap pages and ${required.length} editorial lists`);
}
