// SPDX-License-Identifier: MIT OR Apache-2.0

import { readFile, writeFile } from "node:fs/promises";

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
await Promise.all([
  writePage("cms-documents", "関連文書", [
    "PQC移行の実装・運用に使う原典です。ニュース収集の起点より前の文書も掲載します。",
    ...[...new Set(documents.map(doc => doc.kind))].map(kind => [
      `## ${kind}`,
      ...documents.filter(doc => doc.kind === kind).map(doc => [
        `## ${doc.title} {#${doc.id}}\n`,
        `[${doc.publisher} · ${doc.version}](${doc.url}) · ${doc.state} · 確認日 ${doc.checked_on}`,
        doc.description,
      ].join("  \n")),
    ].join("\n\n")),
  ].join("\n\n"), documents),
  writePage("cms-sources", "情報源", [
    ...sourceCategories.map(category => [
      `## ${category}`,
      sources.filter(source => (source.category || "その他") === category).map(source =>
        `- [${source.title}](${source.homepage})${source.feed ? `（[購読フィード](${source.feed})）` : ""}`).join("\n"),
    ].join("\n\n")),
    "標準化団体や行政機関の参照先は [関連文書](cms-documents.html) に掲載しています。",
  ].join("\n\n")),
]);
