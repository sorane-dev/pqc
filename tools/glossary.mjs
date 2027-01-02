// SPDX-License-Identifier: MIT OR Apache-2.0

import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

export const glossaryPage = "glossary/terms/index.html";
export const glossaryBundle = "okf/glossary.tar.gz";

export async function loadGlossary(root, engineModule) {
  const { parseConcept } = await engineModule("packages/okf/src/parse.ts");
  const { isDraftFrontmatter } = await engineModule("packages/core/src/preview-banner.ts");
  const terms = new Map();
  const dir = join(root, "content");
  for (const name of (await readdir(dir)).sort()) {
    if (!name.startsWith("term-") || !name.endsWith(".md")) continue;
    const file = join(dir, name);
    const raw = await readFile(file, "utf8");
    const { concept } = parseConcept(file, name, raw);
    if (isDraftFrontmatter(concept.frontmatter)) continue;
    const { term_id: id } = concept.frontmatter;
    if (concept.type !== "glossary-term" || typeof id !== "string" || !/^[a-z][a-z0-9-]*$/.test(id)
      || name !== `term-${id}.md` || !concept.description || !concept.body.trim()) {
      throw new Error(`Invalid glossary entry: ${name}`);
    }
    if (!concept.sources?.length || concept.sources.some(({ resource, title }) =>
      !title || URL.parse(resource)?.protocol !== "https:")) {
      throw new Error(`Missing glossary source or title: ${name}`);
    }
    terms.set(id, { slug: name.slice(0, -3), concept, file, raw });
  }
  return terms;
}

// Check that search results and WebMCP can return to the published terms and FAQ answers.
export async function verifyGlossaryIndexes(outDir, terms, faq, preloaded = {}) {
  const readIndex = async (name) => JSON.parse(await readFile(join(outDir, "assets", name), "utf8"));
  const { chunks } = preloaded.searchIndex ?? await readIndex("search-index.json");
  const { pages } = preloaded.webmcp ?? await readIndex("webmcp-content.json");
  const searchable = new Set(chunks.filter((c) => c.doc_type === "glossary-term").map((c) => c.url));
  const readable = new Set(pages.filter((p) => p.doc_type === "glossary-term" && p.sources?.length).map((p) => p.url));
  for (const { slug } of terms.values()) {
    const url = slug + ".html";
    if (!searchable.has(url) || !readable.has(url)) throw new Error(`Missing glossary index entry: ${url}`);
  }
  const searchIds = new Set(chunks.filter((c) => c.url === "faq.html").map((c) => c.heading_slug));
  const sectionIds = new Set(pages.find((p) => p.url === "faq.html")?.sections.map((s) => s.id));
  for (const entry of faq.entries.values()) {
    if (entry.terms?.length && (!searchIds.has(entry.id) || !sectionIds.has(entry.id))) {
      throw new Error(`Missing FAQ anchor in search or WebMCP: ${entry.id}`);
    }
  }
}
