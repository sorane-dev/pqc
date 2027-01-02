// SPDX-License-Identifier: MIT OR Apache-2.0

import { readFile, readdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const generatedStart = "<!-- generated:related-documents -->";
const generatedEnd = "<!-- /generated:related-documents -->";
const generatedPattern = new RegExp(`\\n*${generatedStart}[\\s\\S]*?${generatedEnd}\\n*`);

async function data(name) {
  return JSON.parse(await readFile(new URL(`../data/${name}.json`, import.meta.url), "utf8"));
}

async function writePage(name, title, body, entries) {
  const header = [
    "---",
    "type: reference",
    ...(entries ? [`section_tags: ${JSON.stringify(Object.fromEntries(entries.map(e => [e.id, e.tags])))}`] : []),
    "profile: sorane-okf/0.3",
    `title: ${JSON.stringify(title)}`,
    `cms_managed: ${name}`,
    "excludeFromList: true",
    "---",
  ].join("\n");
  await writeFile(new URL(`../content/${name}.md`, import.meta.url), `${header}\n\n${body}\n`);
}

function parseFrontmatterMeta(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return { title: "", draft: false };
  const block = match[1];
  const draft = /^(?:draft:\s*true|status:\s*["']?draft["']?)\s*$/mi.test(block);
  const rawTitle = block.match(/^title:\s*(.+?)\s*$/m)?.[1] ?? "";
  let title = rawTitle;
  if ((title.startsWith('"') && title.endsWith('"')) || (title.startsWith("'") && title.endsWith("'"))) {
    try {
      title = title.startsWith('"') ? JSON.parse(title) : title.slice(1, -1).replace(/''/g, "'");
    } catch {
      title = title.slice(1, -1);
    }
  }
  return { title, draft };
}

export async function renderCatalog({ terms } = {}) {
  const [{ documents }, { sources }] = await Promise.all([data("documents"), data("sources")]);
  const sourceCategories = [...new Set(sources.map(source => source.category || "その他"))];

  // Related documents live under their glossary terms ("関連用語").
  // Each document lists its terms in data/documents.json; the generated
  // section at the end of each term file is rewritten on every build.
  const contentDir = new URL("../content/", import.meta.url);
  const termFiles = new Map();
  if (terms) {
    for (const [id, entry] of terms) {
      const file = entry.file ?? new URL(`term-${id}.md`, contentDir);
      const text = entry.raw ?? await readFile(file, "utf8");
      termFiles.set(id, { title: entry.concept.title, file, text });
    }
  } else {
    for (const name of (await readdir(contentDir)).sort()) {
      if (!name.startsWith("term-") || !name.endsWith(".md")) continue;
      const file = new URL(name, contentDir);
      const text = await readFile(file, "utf8");
      const { title, draft } = parseFrontmatterMeta(text);
      if (draft || !title) continue;
      termFiles.set(name.slice(5, -3), { title, file, text });
    }
  }

  const docsByTerm = new Map();
  for (const doc of documents) {
    for (const term of doc.terms || []) {
      if (!termFiles.has(term)) throw new Error(`Document ${doc.id} references unknown term: ${term}`);
      let list = docsByTerm.get(term);
      if (!list) {
        list = [];
        docsByTerm.set(term, list);
      }
      list.push(doc);
    }
  }

  for (const [term, { file, text }] of termFiles) {
    const docs = docsByTerm.get(term) || [];
    const section = docs.length ? [
      generatedStart,
      "",
      "## 関連文書",
      "",
      ...docs.map(doc => [
        `### ${doc.title}`,
        "",
        `[${doc.publisher} · ${doc.version}](${doc.url}) · ${doc.state} · 確認日 ${doc.checked_on}`,
        "",
        doc.description,
        "",
      ].join("\n")),
      generatedEnd,
    ].join("\n") : "";
    const next = generatedPattern.test(text)
      ? text.replace(generatedPattern, section ? `\n\n${section}\n` : "\n")
      : section ? `${text.replace(/\n*$/, "\n")}\n${section}\n` : text;
    if (next !== text) await writeFile(file, next);
  }

  await Promise.all([
    writePage("cms-documents", "文書索引", [
      "PQC移行の実装・運用に使う原典の索引です。各文書は[関連用語](glossary/terms/index.html)の用語ページにも掲載しています。ニュース収集の起点より前の文書も含みます。",
      ...[...new Set(documents.map(doc => doc.kind))].map(kind => [
        `## ${kind}`,
        ...documents.filter(doc => doc.kind === kind).map(doc => [
          `## ${doc.title} {#${doc.id}}\n`,
          `[${doc.publisher} · ${doc.version}](${doc.url}) · ${doc.state} · 確認日 ${doc.checked_on}`,
          doc.description,
          (doc.terms || []).length
            ? `関連用語: ${doc.terms.map(term => `[${termFiles.get(term).title}](term-${term}.md)`).join("、")}`
            : "",
        ].filter(Boolean).join("  \n")),
      ].join("\n\n")),
    ].join("\n\n"), documents),
    writePage("cms-sources", "情報源", [
      ...sourceCategories.map(category => [
        `## ${category}`,
        sources.filter(source => (source.category || "その他") === category).map(source =>
          `- [${source.title}](${source.homepage})${source.feed ? `（[購読フィード](${source.feed})）` : ""}`).join("\n"),
      ].join("\n\n")),
      "標準化団体や行政機関の参照先は [関連用語](glossary/terms/index.html) と [文書索引](cms-documents.html) に掲載しています。",
    ].join("\n\n")),
  ]);

  return { documents, sources };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  await renderCatalog();
}
