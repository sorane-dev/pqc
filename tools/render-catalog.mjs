// SPDX-License-Identifier: MIT OR Apache-2.0

import { readFile, readdir, writeFile } from "node:fs/promises";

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

const { documents } = await data("documents");
const { sources } = await data("sources");
const sourceCategories = [...new Set(sources.map(source => source.category || "その他"))];

// Related documents live under their glossary terms ("関連用語").
// Each document lists its terms in data/documents.json; the generated
// section at the end of each term file is rewritten on every build.
const generatedStart = "<!-- generated:related-documents -->";
const generatedEnd = "<!-- /generated:related-documents -->";
const termTitles = new Map();
const contentDir = new URL("../content/", import.meta.url);
for (const name of await readdir(contentDir)) {
  if (!name.startsWith("term-") || !name.endsWith(".md")) continue;
  const text = await readFile(new URL(name, contentDir), "utf8");
  const title = text.match(/^title:\s*(.+)$/m)?.[1]?.trim();
  if (title) termTitles.set(name.slice(5, -3), title);
}
const docsByTerm = new Map();
for (const doc of documents) {
  for (const term of doc.terms || []) {
    if (!termTitles.has(term)) throw new Error(`Document ${doc.id} references unknown term: ${term}`);
    if (!docsByTerm.has(term)) docsByTerm.set(term, []);
    docsByTerm.get(term).push(doc);
  }
}
for (const term of termTitles.keys()) {
  const file = new URL(`term-${term}.md`, contentDir);
  const text = await readFile(file, "utf8");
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
  const pattern = new RegExp(`\\n*${generatedStart}[\\s\\S]*?${generatedEnd}\\n*`);
  const next = pattern.test(text)
    ? text.replace(pattern, section ? `\n\n${section}\n` : "\n")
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
          ? `関連用語: ${doc.terms.map(term => `[${termTitles.get(term)}](term-${term}.md)`).join("、")}`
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
