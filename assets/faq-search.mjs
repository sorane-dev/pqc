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

function startFaqSearch(page) {
  const form = page.querySelector(".faq-search-form");
  const input = page.querySelector("#faq-query");
  const topic = page.querySelector("#faq-topic");
  const availableTopics = new Set([...topic.options].map(({ value }) => value));
  const list = page.querySelector(".faq-list");
  const reset = page.querySelector("[data-faq-reset]");
  const status = page.querySelector("[data-faq-status]");
  const empty = page.querySelector("[data-faq-empty]");
  const records = [...list.querySelectorAll(".faq")].map((element) => ({
    element,
    question: element.querySelector(".faq-question").textContent.trim(),
    answer: [...element.querySelectorAll(".faq-answer > p")].map((paragraph) => paragraph.textContent).join(" "),
    keywords: element.dataset.faqKeywords,
    topic: element.dataset.faqTopic,
  }));
  const search = prepareFaqSearch(records);

  function renderAddress() {
    const url = new URL(location.href);
    const q = (url.searchParams.get("q") ?? "").trim().slice(0, input.maxLength);
    const selection = url.searchParams.get("topic");
    input.value = q;
    topic.value = availableTopics.has(selection) ? selection : "";
    const results = rankFaqSearch(search, q).filter((record) => !topic.value || record.topic === topic.value);
    const visible = new Set(results);
    for (const record of records) record.element.hidden = !visible.has(record);
    for (const result of results) list.append(result.element);
    status.textContent = `${results.length}件のFAQ`;
    reset.hidden = !q && !topic.value;
    empty.hidden = results.length > 0;
    if (url.hash === "#faq-sources") page.querySelector("#faq-sources").open = true;
  }

  function navigate(value, selection) {
    const url = new URL(location.href);
    const q = value.trim().slice(0, input.maxLength);
    if (q) url.searchParams.set("q", q);
    else url.searchParams.delete("q");
    if (selection) url.searchParams.set("topic", selection);
    else url.searchParams.delete("topic");
    url.hash = "";
    if (url.href !== location.href) history.pushState(null, "", url);
    renderAddress();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    navigate(input.value, topic.value);
  });
  topic.addEventListener("change", () => navigate(input.value, topic.value));
  reset.addEventListener("click", () => {
    navigate("", "");
    input.focus();
  });
  for (const button of page.querySelectorAll("[data-faq-example]")) {
    button.addEventListener("click", () => navigate(button.dataset.faqExample, topic.value));
  }
  window.addEventListener("popstate", renderAddress);
  window.addEventListener("hashchange", renderAddress);
  page.querySelector("[data-faq-controls]").hidden = false;
  renderAddress();
}

if (typeof document !== "undefined") {
  const page = document.querySelector(".faq-page");
  if (page) startFaqSearch(page);
}
