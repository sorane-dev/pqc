// SPDX-License-Identifier: MIT OR Apache-2.0

const feed = document.querySelector("[data-news-feed]");
if (feed) {
  const panels = [...feed.querySelectorAll("[data-feed-panel]")];
  const views = [...feed.querySelectorAll("[data-feed-view]")];
  const filter = feed.querySelector("[data-feed-filter]");
  const select = filter?.querySelector("select");
  const topics = new Set(select ? [...select.options].map((option) => option.value) : [""]);
  const empty = feed.querySelector("[data-feed-empty]");
  const status = feed.querySelector("[data-feed-status]");
  let view;

  function viewUrl(nextView, topic) {
    const url = new URL(location.href);
    if (url.hash === "#news-latest" || url.hash === "#news-stories") url.hash = "";
    if (nextView === "stories") url.searchParams.set("view", "stories");
    else url.searchParams.delete("view");
    if (topic) url.searchParams.set("topic", topic);
    else url.searchParams.delete("topic");
    return url;
  }

  function render() {
    const url = new URL(location.href);
    const requestedView = url.searchParams.get("view");
    view = requestedView === "stories" || (!requestedView && url.hash === "#news-stories") ? "stories" : "latest";
    const requestedTopic = url.searchParams.get("topic");
    const topic = topics.has(requestedTopic) ? requestedTopic : "";
    if (select) select.value = topic;

    for (const link of views) {
      link.href = viewUrl(link.dataset.feedView, topic);
      if (link.dataset.feedView === view) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }

    let count = 0;
    for (const panel of panels) {
      panel.hidden = panel.dataset.feedPanel !== view;
      if (panel.hidden) continue;
      for (const entry of panel.querySelectorAll("[data-feed-topics]")) {
        entry.hidden = Boolean(topic && !entry.dataset.feedTopics.split(" ").includes(topic));
        if (!entry.hidden) count += 1;
      }
      for (const story of panel.querySelectorAll("[data-feed-story]")) {
        const visible = story.querySelectorAll("[data-feed-topics]:not([hidden])").length;
        story.hidden = visible === 0;
        const storyCount = story.querySelector("[data-feed-story-count]");
        if (storyCount) storyCount.textContent = `${visible}件`;
      }
    }
    if (empty) empty.hidden = count > 0;
    if (status) status.textContent = `${count}件の記事`;
  }

  function navigate(nextView, topic) {
    const url = viewUrl(nextView, topic);
    if (url.href !== location.href) history.pushState(null, "", url);
    render();
  }

  for (const link of views) {
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(link.dataset.feedView, select?.value);
    });
  }
  select?.addEventListener("change", () => navigate(view, select.value));
  window.addEventListener("popstate", render);


  // Shuffle entries sharing the newest date so same-day articles take turns
  // at the top on each visit. Older entries keep their order.
  function shuffleNewest() {
    const panel = panels.find((item) => item.dataset.feedPanel === "latest");
    const list = panel?.querySelector(".feed-list");
    if (!list) return;
    const entries = [...list.children];
    const dateOf = (entry) => entry.querySelector("time")?.dateTime?.slice(0, 10) ?? "";
    const newest = entries.map(dateOf).sort().at(-1);
    if (!newest) return;
    const head = entries.filter((entry) => dateOf(entry) === newest);
    if (head.length < 2) return;
    for (let i = head.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [head[i], head[j]] = [head[j], head[i]];
    }
    const rest = entries.filter((entry) => dateOf(entry) !== newest);
    list.replaceChildren(...head, ...rest);
  }
  shuffleNewest();

  feed.dataset.feedEnhanced = "";
  if (filter) filter.hidden = false;
  render();
}

