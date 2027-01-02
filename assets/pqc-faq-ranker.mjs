// SPDX-License-Identifier: MIT OR Apache-2.0

import { buildRelatedIndex, rankRelated, relatedTerms } from "./faq-related-search.mjs";

const broadWords = new Set("これ それ どれ 教え 説明 比較 自分 気 どう すべき する 質問 意味 最新 一番 知り たい わかり やり方 方法 情報 今回 資料 でき ます です なる 知 使い 使う 発行 再 何 番".split(" "));
const generalTerms = new Set("pqc 暗号 量子 移行 計算 機 資産 対応 設定 運用 変更 必要".split(" "));

function normalize(value) {
  return value.normalize("NFKC").toLowerCase()
    .replace(/\b(ml|slh)[\s_‐‑–−-]*(kem|dsa)/g, "$1$2")
    .replace(/耐量子計算機暗号|耐量子暗号|ポスト量子暗号|耐量子|ポスト量子/g, " pqc ")
    .replace(/クラウドフレア/g, " cloudflare ")
    .replace(/\s+/g, " ").trim();
}

export function prepareFaqSearch(records) {
  const index = buildRelatedIndex(records, normalize);
  const keys = records.map((record) => [record.question, record.keywords].map(normalize));
  return { records, index, keys };
}

export function rankFaqSearch(search, rawQuery) {
  const query = normalize(rawQuery).replace(/[?？。！!]+$/u, "").trim();
  if (!query) return search.records;

  const phrase = search.keys.flatMap(([question, keywords], order) => {
    if (question.replace(/[?？]+$/u, "") === query) return [{ order, score: 2 }];
    if (query.length > 1 && (question.includes(query) || keywords.includes(query))) return [{ order, score: 1 }];
    return [];
  }).sort((a, b) => b.score - a.score).map(({ order }) => order);

  const { terms } = relatedTerms(query, normalize);
  const useful = new Set([...terms].filter((term) => !broadWords.has(term)));
  const subjectTerms = [...useful].filter((term) => !generalTerms.has(term));
  const indexedSubject = subjectTerms.filter((term) => Object.hasOwn(search.index, term));
  const evidence = new Set();
  for (const term of indexedSubject) {
    const postings = search.index[term];
    for (let i = 0; i < postings.length; i += 2) evidence.add(postings[i]);
  }
  const related = rankRelated(search.index, search.records.length, { terms: useful, expansion: new Set() })
    .filter((order) => subjectTerms.length === 0 || evidence.has(order));
  return [...new Set([...phrase, ...related])].map((order) => search.records[order]);
}

let searchPromise;

function loadFaqSearch() {
  if (!searchPromise) {
    searchPromise = fetch(new URL("../data/pqc-faq.json", import.meta.url))
      .then(async (response) => {
        if (!response.ok) throw new Error(`FAQ data unavailable (${response.status})`);
        const { entries } = await response.json();
        return prepareFaqSearch(entries.map((entry) => ({ ...entry, keywords: entry.keywords.join(" ") })));
      })
      .catch((error) => {
        searchPromise = undefined;
        throw error;
      });
  }
  return searchPromise;
}

export async function rankFaq(query, { signal } = {}) {
  signal?.throwIfAborted();
  const loaded = loadFaqSearch();
  const search = await (signal ? new Promise((resolve, reject) => {
    const onAbort = () => reject(signal.reason);
    signal.addEventListener("abort", onAbort, { once: true });
    loaded.then(
      (value) => { signal.removeEventListener("abort", onAbort); resolve(value); },
      (error) => { signal.removeEventListener("abort", onAbort); reject(error); },
    );
  }) : loaded);
  signal?.throwIfAborted();
  return rankFaqSearch(search, query).map(({ id }) => `faq.html#${id}`);
}
