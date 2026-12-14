// SPDX-License-Identifier: MIT OR Apache-2.0

import { prepareFaqSearch, rankFaqSearch } from "./pqc-faq-ranker.mjs";

export { prepareFaqSearch, rankFaqSearch };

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
    answer: element.dataset.faqAnswer,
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
