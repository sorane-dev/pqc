// SPDX-License-Identifier: MIT OR Apache-2.0

import { readFile, writeFile } from "node:fs/promises";

const idPattern = /^[a-z][a-z0-9-]*$/;

function indexById(records, label) {
  const index = new Map();
  for (const record of records) {
    if (typeof record.id !== "string" || !idPattern.test(record.id) || index.has(record.id)) {
      throw new Error(`Invalid or duplicate FAQ ${label} ID: ${record.id}`);
    }
    index.set(record.id, record);
  }
  return index;
}

export async function loadFaq() {
  const data = JSON.parse(await readFile(new URL("../data/faq.json", import.meta.url), "utf8"));
  const sources = indexById(data.sources, "source");
  const topics = indexById(data.topics, "topic");
  const entries = indexById(data.entries, "entry");
  const entriesBySource = new Map([...sources.keys()].map((id) => [id, []]));
  for (const source of sources.values()) {
    const url = URL.parse(source.url);
    if (url?.protocol !== "https:" || url.username || url.password || !source.title || !source.publisher
      || !/^\d{4}-\d{2}-\d{2}$/.test(source.checked_on) || !Number.isFinite(Date.parse(source.checked_on))) {
      throw new Error(`Invalid FAQ source: ${source.id}`);
    }
  }
  for (const entry of entries.values()) {
    if (!topics.has(entry.topic) || !entry.question.trim() || !entry.answer.trim()
      || !entry.sources.length || entry.sources.some((source) => !sources.has(source))) {
      throw new Error(`Incomplete FAQ entry: ${entry.id}`);
    }
    for (const id of new Set(entry.sources)) entriesBySource.get(id).push(entry);
  }
  return { data, sources, topics, entries, entriesBySource };
}

const markdownLink = ({ url, title, publisher }) =>
  `- [${`${publisher} · ${title}`.replace(/[\\\[\]]/g, "\\$&")}](<${url}>)`;

function termLinks(entry, terms) {
  if (!entry.terms) return [];
  const links = entry.terms.map((id) => {
    const term = terms.get(id);
    if (!term) throw new Error(`Unknown glossary term in FAQ ${entry.id}: ${id}`);
    return `[${term.concept.title.replace(/[\\\[\]]/g, "\\$&")}](${term.slug}.md)`;
  });
  return links.length ? [`関連用語　${links.join("、")}`] : [];
}

export async function writeFaqContent(faq, terms) {
  const lastChecked = [...faq.sources.values()].map((source) => source.checked_on).sort().at(-1);
  const sectionSources = Object.fromEntries(faq.data.entries.map(entry => [
    entry.id,
    entry.sources.map(id => {
      const source = faq.sources.get(id);
      return { id, resource: source.url, title: source.title, author: source.publisher, checked_on: source.checked_on };
    }),
  ]));
  const header = [
    "---",
    "type: faq",
    `section_tags: ${JSON.stringify(Object.fromEntries(faq.data.entries.map(e => [e.id, e.tags])))}`,
    `section_sources: ${JSON.stringify(sectionSources)}`,
    "title: 実装・運用FAQ",
    "profile: sorane-okf/0.3",
    "digitalSourceType: trainedAlgorithmicMedia",
    "aiDisclosureNote: AIが各回答の原典をもとに作成した要約です。",
    `updated: '${lastChecked}'`,
    "---",
  ].join("\n");
  const body = faq.data.entries.map((entry) => [
    `## ${entry.question} {#${entry.id}}`,
    entry.answer,
    ...termLinks(entry, terms),
    entry.sources.map((id) => markdownLink(faq.sources.get(id))).join("\n"),
  ].join("\n\n")).join("\n\n");
  await writeFile(new URL("../content/faq.md", import.meta.url), `${header}\n\n${body}\n`);
}
