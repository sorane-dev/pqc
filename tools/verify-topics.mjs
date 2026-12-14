// SPDX-License-Identifier: MIT OR Apache-2.0

import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Check published projections, including the ID of each answer and each document.
export async function verifyTopics(outDir, registry, feed, faq, terms) {
  const read = async path => JSON.parse(await readFile(join(outDir, path), "utf8"));
  const { chunks } = await read("assets/search-index.json");
  const { pages } = await read("assets/webmcp-content.json");
  const { documents } = await read("../data/documents.json");
  const ids = new Set(Object.keys(registry));
  const valid = tags => Array.isArray(tags) && tags.length && tags.every(id => ids.has(id))
    && tags.length === new Set(tags).size;
  for (const filter of feed.topics) {
    if (!valid(filter.tags)) throw new Error("Unknown feed tag in " + filter.id);
  }
  const published = new Map(pages.map(page => [page.url, page]));
  function check(url, anchor, expected) {
    const page = published.get(url);
    const entry = anchor ? page?.sections.find(section => section.id === anchor) : page;
    const tags = entry?.tags;
    const hits = chunks.filter(chunk => chunk.url === url && (!anchor || chunk.heading_slug === anchor));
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
