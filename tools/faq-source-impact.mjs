// SPDX-License-Identifier: MIT OR Apache-2.0

import { loadFaq } from "./render-faq.mjs";

const sourceIds = [...new Set(process.argv.slice(2))];
const { sources, entriesBySource } = await loadFaq();

if (!sourceIds.length || sourceIds.some((id) => !sources.has(id))) {
  console.error("使い方: node tools/faq-source-impact.mjs <出典ID> [<出典ID> ...]");
  console.error(`出典ID: ${[...sources.keys()].join(", ")}`);
  process.exit(1);
}

const affected = new Map();
for (const id of sourceIds) {
  const entries = entriesBySource.get(id);
  console.log(`${id}  ${entries.length}件  ${sources.get(id).url}`);
  for (const entry of entries) {
    if (!affected.has(entry.id)) affected.set(entry.id, { question: entry.question, sourceIds: [] });
    affected.get(entry.id).sourceIds.push(id);
  }
}
console.log(`\n再確認の候補 ${affected.size}問`);
for (const [id, { question, sourceIds }] of affected) {
  console.log(`faq.html#${id}  ${question}  (${sourceIds.join(", ")})`);
}
