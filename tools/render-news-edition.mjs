// SPDX-License-Identifier: MIT OR Apache-2.0

import { readFile, readdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { glossaryPage } from "./glossary.mjs";

const latestTitle = "最新情報";
const guideTag = "技術解説";
const guidePage = "technical-guides.html";
const eventTag = "イベント";
const eventPage = "events.html";
const sections = [
  ["index.html", latestTitle],
  [guidePage, guideTag],
  [eventPage, eventTag],
  ["standards-map.html", "標準マップ"],
  ["migration-guide.html", "移行ガイド"],
  [glossaryPage, "関連用語"],
  ["faq.html", "FAQ"],
  ["cms-sources.html", "情報源"],
];
const recentLimit = 30;
const inlineSummaryLimit = 500;
const proseTags = new Set([
  "p", "ul", "ol", "li", "blockquote", "a", "em", "strong", "code", "span", "br",
  "b", "i", "s", "del", "sub", "sup", "ruby", "rt", "rp",
]);
const publishers = {
  "blog.cloudflare.com": "Cloudflare",
  "nist.gov": "NIST",
  "nsa.gov": "NSA",
  "anthropic.com": "Anthropic",
  "blog.ethereum.org": "Ethereum Foundation",
  "blog.google": "Google",
  "blog.mozilla.org": "Mozilla",
  "blogs.microsoft.com": "Microsoft",
  "blogs.windows.com": "Microsoft Edge",
  "certification.enisa.europa.eu": "ENISA",
  "cloud.google.com": "Google Cloud",
  "csa.gov.sg": "シンガポールCSA",
  "cyber.gouv.fr": "ANSSI",
  "cyber.gov.au": "豪州ASD",
  "delvingbitcoin.org": "Delving Bitcoin",
  "public-inspection.federalregister.gov": "米商務省BIS",
  "fireblocks.com": "Fireblocks",
  "ncsc.gov.uk": "英国NCSC",
  "newsroom.ibm.com": "IBM",
  "openai.com": "OpenAI",
  "sipri.org": "SIPRI",
  "solana.com": "Solana Foundation",
  "whitehouse.gov": "米ホワイトハウス",
  "www8.cao.go.jp": "内閣府",
};
const aiLabels = new Map([
  ["fully-generated.svg", "AI生成"],
  ["partially-modified.svg", "AIによる一部改変"],
  ["basic.svg", "AI関与"],
]);
const localOrigin = "https://portal.invalid/";
const portalOrigin = new URL(localOrigin).origin;
const japaneseDate = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
});

const attr = (node, name) => node?.attrs?.find((entry) => entry.name === name)?.value;
const hasClass = (node, name) => attr(node, "class")?.split(/\s+/).includes(name);
const byClass = (name) => (node) => hasClass(node, name);
const byTag = (name) => (node) => node.tagName === name;

function* elements(node, match) {
  for (const child of node?.childNodes ?? []) {
    if (match(child)) yield child;
    yield* elements(child, match);
  }
}

const find = (node, match) => elements(node, match).next().value;

function required(node, match, label) {
  const child = find(node, match);
  if (!child) throw new Error(`soraneSites output is missing ${label}`);
  return child;
}

const defaultEscapeHtml = (value = "") => value.replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char]));
let escapeHtmlFn = defaultEscapeHtml;
const html = (value = "") => escapeHtmlFn(value);
const nodeText = (node) => node?.value ?? node?.childNodes?.map(nodeText).join("") ?? "";

function publisherFrom(source) {
  const url = URL.parse(source);
  if (url?.hostname === "github.com" && url.pathname.startsWith("/openssh/")) return "OpenSSH";
  const host = url?.hostname.replace(/^www\./, "");
  return host ? (Object.hasOwn(publishers, host) ? publishers[host] : host) : "";
}

function singleLinkUrl(node) {
  const children = node.childNodes.filter((child) => child.tagName || nodeText(child).trim());
  if (children.length !== 1) return undefined;
  const [child] = children;
  if (node.tagName === "li" && child.tagName === "p") return singleLinkUrl(child);
  return child.tagName === "a" ? attr(child, "href") : undefined;
}

function inlineSummary(body, sources, serializeOuter) {
  if (!body) return "";
  const urls = new Set(sources.map((source) => source.href));
  const blocks = body.childNodes.filter((node) => {
    if (!node.tagName && !nodeText(node).trim()) return false;
    if (node.tagName === "p") return !urls.has(singleLinkUrl(node));
    if (node.tagName !== "ul") return true;
    const entries = node.childNodes.filter((child) => child.tagName || nodeText(child).trim());
    return !entries.length || !entries.every((entry) => entry.tagName === "li" && urls.has(singleLinkUrl(entry)));
  });

  const contextDependent = (node) => node.tagName && (
    !proseTags.has(node.tagName) || attr(node, "id") !== undefined ||
    (node.tagName === "a" && !/^(?:https?:\/\/|\/(?!\/))/i.test(attr(node, "href") ?? ""))
  );
  const length = blocks.map(nodeText).join("").trim().length;
  if (!length || length > inlineSummaryLimit) return "";
  if (blocks.some((block) => contextDependent(block) || find(block, contextDependent))) return "";
  return blocks.map((block) => serializeOuter(block)).join("\n");
}

function articleData(document, article, serializeOuter) {
  const header = find(article, byTag("header"));
  const description = find(document, (node) => node.tagName === "meta" && attr(node, "name") === "description");
  const sources = [...elements(find(article, byClass("article-sources")), byTag("a"))]
    .map((link) => ({ href: attr(link, "href"), title: nodeText(link).trim() }))
    .filter((source) => /^https?:\/\//i.test(source.href ?? ""));
  return {
    title: nodeText(find(header, byTag("h1"))),
    date: attr(find(header, byTag("time")), "datetime"),
    lead: attr(description, "content")?.trim(),
    publisher: publisherFrom(sources[0]?.href ?? ""),
    sources,
    inlineSummary: inlineSummary(find(article, byClass("article-body")), sources, serializeOuter),
    tags: [...elements(find(header, byClass("topic-links")), byTag("a"))].map(link => attr(link, "data-topic")),
  };
}

function dateLabel(value) {
  const date = /^\d{4}-\d{2}-\d{2}/.exec(value ?? "")?.[0];
  if (!date || Number.isNaN(Date.parse(date))) return "";
  return japaneseDate.format(new Date(date));
}

function newsMeta(item) {
  const date = dateLabel(item.date);
  return `<div class="news-meta">${[
    item.publisher && `<span class="news-publisher">${html(item.publisher)}</span>`,
    date && `<time datetime="${html(item.date)}">${date}</time>`,
    item.aiLabel && `<span class="news-ai-label">${html(item.aiLabel)}</span>`,
  ].filter(Boolean).join("")}</div>`;
}

function searchIcon() {
  return '<span class="search-mark" aria-hidden="true"></span>';
}

function siteHeader(prefix, active, current, site) {
  const brand = html(site.title).replace(/^PQC/, '<span class="brand-acronym">PQC</span>');
  const nav = sections.map(([path, label]) => {
    const marker = active === path ? ' class="is-active"' : "";
    const page = current === path ? ' aria-current="page"' : "";
    return `<a href="${prefix}${path}"${marker}${page}>${label}</a>`;
  }).join("");
  return `<div class="masthead">
    <div class="site-width masthead-content">
      <div class="site-brand">
        <a class="site-title" href="${prefix}index.html">${brand}</a>
        <p>${html(site.description)}</p>
      </div>
      <div class="masthead-actions">
        <a href="${prefix}topics/index.html">タグ</a>
        <a href="${prefix}search.html"${current === "search.html" ? ' aria-current="page"' : ""}>${searchIcon()}検索</a>
        <a class="masthead-feed" href="${prefix}feed.xml">Atom購読 <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </div>
  <nav class="site-width site-nav" aria-label="主要メニュー">${nav}</nav>`;
}

function siteFooter(prefix, hasArchive, footerInfo, siteTitle) {
  return `<div class="site-width footer-content">
    <div><a class="footer-title" href="${prefix}index.html">${html(siteTitle)}</a>
      <p>サイト公開 <time datetime="2026-12-13">2026年12月13日</time></p></div>
    ${footerInfo}
    <nav aria-label="購読とアーカイブ">
      ${hasArchive ? `<a href="${prefix}archive/index.html">年別アーカイブ</a>` : ""}
      <a href="${prefix}topics/index.html">タグ一覧</a>
      <a href="${prefix}feed.xml">Atom購読</a>
    </nav>
  </div>`;
}

function referenceLinks() {
  const resources = [
    ["standards-map.html", "標準マップ"],
    ["migration-guide.html", "移行ガイド"],
    [glossaryPage, "関連用語"],
    ["cms-documents.html", "文書索引"],
    ["faq.html", "実装・運用FAQ"],
    ["cms-sources.html", "情報源"],
    ["topics/index.html", "タグ一覧"],
    ["feed.xml", "Atom購読"],
  ];
  return `<aside class="feed-resources" aria-labelledby="reference-links-title">
    <h2 id="reference-links-title">実装・運用リファレンス</h2>
    <ul>${resources.map(([href, title]) => `<li><a href="${href}">${title}<span aria-hidden="true">→</span></a></li>`).join("")}</ul>
  </aside>`;
}

function feedSummary(item, { includeBody = false } = {}) {
  const lead = item.lead ? `<p>${html(item.lead)}</p>` : "";
  const summary = (includeBody && item.inlineSummary) || lead;
  return summary ? `<div class="feed-summary">${summary}</div>` : "";
}

function feedSources(item) {
  if (!item.sources.length) return "";
  const sourceLabel = item.tags.includes("technical-guides") ? "参考資料" : "原典";
  const links = item.sources.map(({ href, title }) => {
    const label = html(title || new URL(href).hostname);
    return `<li><a href="${html(href)}" aria-label="${sourceLabel} ${label}">${label} <span aria-hidden="true">↗</span></a></li>`;
  });
  return `<div class="feed-entry-links"><span>${sourceLabel}</span><ul role="list">${links.join("")}</ul></div>`;
}

function feedList(items, headingLevel) {
  return `<ul class="feed-list">${items.map((item) => {
    const { title, date, publisher, aiLabel, topics, href } = item;
    const fullDate = dateLabel(date);
    const shortDate = fullDate && date.slice(5, 10).split("-").map(Number).join("/");
    return `<li class="feed-entry" data-feed-topics="${topics.map((topic) => html(topic.id)).join(" ")}">
      <article>
        <div class="feed-meta">
          ${fullDate ? `<time datetime="${html(date)}" aria-label="${fullDate}" title="${fullDate}">${shortDate}</time>` : ""}
          ${publisher ? `<span class="news-publisher">${html(publisher)}</span>` : ""}
          ${topics.map((topic) => `<span class="feed-topic">${html(topic.title)}</span>`).join("")}
          ${aiLabel ? `<span class="news-ai-label">${html(aiLabel)}</span>` : ""}
        </div>
        <h${headingLevel}><a href="${html(href)}">${html(title)}</a></h${headingLevel}>
        ${feedSummary(item)}
        ${feedSources(item)}
      </article>
    </li>`;
  }).join("")}</ul>`;
}

function featuredStory(feature, article) {
  if (!article) return "";
  const { artwork } = feature;
  return `<aside class="feed-feature" aria-labelledby="feed-feature-title">
    <a class="feed-feature-link" href="${html(article.href)}" aria-labelledby="feed-feature-title">
      ${artwork?.src ? `<img class="feed-feature-art" src="${html(artwork.src)}" alt="${html(artwork.alt)}" width="600" height="264">` : ""}
      <div class="feed-feature-copy">
        <div class="feed-feature-meta">
          <span>${html(article.topics[0]?.title ?? latestTitle)}</span>
          ${article.aiLabel ? `<span class="news-ai-label">${html(article.aiLabel)}</span>` : ""}
        </div>
        <h2 id="feed-feature-title">${html(feature.title || article.title)} <span aria-hidden="true">→</span></h2>
      </div>
    </a>
  </aside>`;
}

function frontPage(news, editorial, hasArchive, featureArticle) {
  const recent = news.slice(0, recentLimit);
  const groupedPaths = new Set(editorial.stories.flatMap((story) => story.articles));
  const stories = editorial.stories.map((story) => ({
    title: story.title,
    items: news.filter((item) => story.articles.includes(item.path)),
  }));
  const ungrouped = recent.filter((item) => !groupedPaths.has(item.path) && !item.tags.includes("technical-guides"));
  stories.push({ title: guideTag, items: recent.filter((item) => item.tags.includes("technical-guides")) });
  const featuredStories = stories.filter((story) => story.items.length)
    .sort((a, b) => (b.items[0].date ?? "").localeCompare(a.items[0].date ?? ""));
  if (ungrouped.length) featuredStories.push({ title: "個別のニュース", items: ungrouped });
  const available = new Set([...recent, ...featuredStories.flatMap((story) => story.items)].flatMap((item) => item.topics));
  const availableTopics = editorial.topics.filter((topic) => available.has(topic));
  return `<div class="front-page" data-news-feed>
    <h1>${latestTitle}</h1>
    <div class="feed-layout">
      ${featuredStory(editorial.feature, featureArticle)}
      ${recent.length ? `<section class="feed-panel" aria-label="最新情報">
        <div class="feed-controls">
          <nav class="feed-views" aria-label="表示方法">
            <a href="#news-latest" data-feed-view="latest">新着順</a>
            <a href="#news-stories" data-feed-view="stories">話題別</a>
          </nav>
          ${availableTopics.length ? `<div class="feed-filter" data-feed-filter hidden>
            <label for="news-topic">トピック</label>
            <select id="news-topic">
              <option value="">すべてのトピック</option>
              ${availableTopics.map((topic) => `<option value="${html(topic.id)}">${html(topic.title)}</option>`).join("")}
            </select>
          </div>` : ""}
        </div>
        <p class="feed-empty" data-feed-empty hidden>このトピックの記事は、この一覧にありません。</p>
        <p class="visually-hidden" data-feed-status role="status"></p>
        <section id="news-latest" data-feed-panel="latest" aria-labelledby="news-latest-title">
          <h2 class="visually-hidden" id="news-latest-title">新着順</h2>
          ${feedList(recent, 3)}
        </section>
        <section id="news-stories" data-feed-panel="stories" aria-labelledby="news-stories-title">
          <h2 class="visually-hidden" id="news-stories-title">話題別</h2>
          ${featuredStories.map(({ title, items }) => `<section class="feed-story" data-feed-story>
            <h3>${html(title)} <span data-feed-story-count>${items.length}件</span></h3>
            ${feedList(items, 4)}
          </section>`).join("")}
        </section>
        ${hasArchive ? `<div class="feed-archive"><a href="archive/index.html">年別アーカイブ <span aria-hidden="true">→</span></a>${news.length > recentLimit ? `<span>新着順は最新${recentLimit}件を表示</span>` : ""}</div>` : ""}
      </section>` : '<p class="feed-empty">掲載中の記事はありません。</p>'}
      ${referenceLinks()}
    </div>
  </div>`;
}

function faqControls(faq) {
  const examples = ["TLS 証明書", "暗号の棚卸し", "SBOM CBOM", "OpenSSH 警告", "Bitcoin"];
  return `<div class="faq-explainer"><span class="news-ai-label">AI生成</span><p>公式FAQ・技術文書をもとにした日本語の要約です。</p><a href="#faq-sources">原典一覧</a></div>
    <div class="faq-search-controls" data-faq-controls hidden>
      <form class="faq-search-form" role="search" aria-label="FAQ内検索">
        <label for="faq-query">質問やキーワードで探す</label>
        <div class="faq-search-input-row">
          <input type="search" id="faq-query" name="q" maxlength="240" placeholder="例　TLSの鍵交換を変えたら証明書も変わる？">
          <button type="submit">FAQを検索</button>
        </div>
        <div class="faq-search-examples"><span>検索例</span>${examples.map((example) => `<button type="button" data-faq-example="${html(example)}">${html(example)}</button>`).join("")}</div>
      </form>
      <div class="faq-filter-row">
        <label for="faq-topic">分野</label>
        <select id="faq-topic"><option value="">すべての分野</option>${faq.data.topics.map((topic) => `<option value="${html(topic.id)}">${html(topic.title)}</option>`).join("")}</select>
        <button type="button" data-faq-reset hidden>条件をクリア</button>
        <p data-faq-status role="status"></p>
      </div>
    </div>
    <p class="faq-empty" data-faq-empty hidden>一致するFAQが見つかりません。製品名や規格番号でも検索できます。</p>`;
}

function faqSourceDirectory(faq) {
  const items = [...faq.sources.values()].flatMap((source) => {
    const entries = faq.entriesBySource.get(source.id);
    if (!entries.length) return [];
    return `<li>
      <a href="${html(source.url)}">${html(source.publisher)} · ${html(source.title)}</a>
      <span>${entries.length}件 · 確認日 <time datetime="${source.checked_on}">${dateLabel(source.checked_on)}</time></span>
    </li>`;
  }).join("");
  return `<details class="faq-source-directory" id="faq-sources">
    <summary>収録したFAQの原典とデータ</summary>
    <p><a href="data/pqc-faq.json">原典情報付きFAQデータ（JSON）</a></p>
    <ul>${items}</ul>
  </details>`;
}

export async function renderNewsEdition(outDir, engine, site, editorial, faq, terms, registerLists) {
  // Use the same HTML parser installed by the soraneSites build.
  const resolveModule = createRequire(join(engine, "package.json"));
  const { parse, parseFragment, serialize, serializeOuter } = await import(pathToFileURL(resolveModule.resolve("parse5")));
  try {
    const { escapeHtml } = await import(pathToFileURL(join(engine, "packages/core/src/html-escape.ts")).href);
    escapeHtmlFn = typeof escapeHtml === "function" ? (value = "") => escapeHtml(value) : defaultEscapeHtml;
  } catch {
    escapeHtmlFn = defaultEscapeHtml;
  }
  const filenames = (await readdir(outDir, { recursive: true }))
    .filter((path) => path.endsWith(".html") && path !== "assets/pwa-offline.html");
  const pages = new Map();
  const articles = new Map();

  for (const path of filenames) {
    const document = parse(await readFile(join(outDir, path), "utf8"));
    pages.set(path, document);
    const article = find(document, byClass("article-page"));
    if (article && !hasClass(article, "not-found-page")) {
      const entry = articleData(document, article, serializeOuter);
      if (entry.tags.includes("technical-guides")) entry.publisher = site.title;
      articles.set(path, entry);
    }
  }

  function listItem(node, path, link) {
    const href = attr(find(node, link), "href");
    const target = href && new URL(href, new URL(path, localOrigin));
    const articlePath = target?.origin === portalOrigin && decodeURIComponent(target.pathname.slice(1));
    const article = articles.get(articlePath);
    if (!article) return undefined;
    const badge = find(node, byClass("ai-disclosure-compact"));
    const badgeFile = attr(badge, "src")?.split("/").at(-1);
    return { ...article, path: articlePath, href, aiLabel: badge && (aiLabels.get(badgeFile) ?? attr(badge, "alt")) };
  }

  // Read the published news list and its AI disclosure flags before rewriting the pages.
  const published = new Map();
  const listTitle = byClass("blog-list-title");
  for (const [path, document] of pages) {
    if (!/^archive\/\d{4}-\d{2}\.html$/.test(path)) continue;
    for (const row of elements(document, byClass("blog-list-item"))) {
      const item = listItem(row, path, listTitle);
      if (item) published.set(item.path, item);
    }
  }
  const index = pages.get("index.html");
  const featured = find(index, byClass("blog-featured"));
  const featuredItem = featured && listItem(featured, "index.html", byTag("a"));
  if (featuredItem && !published.has(featuredItem.path)) published.set(featuredItem.path, featuredItem);
  for (const row of elements(index, byClass("blog-list-item"))) {
    const item = listItem(row, "index.html", listTitle);
    if (item && !published.has(item.path)) published.set(item.path, item);
  }
  for (const path of published.keys()) {
    if (!articles.get(path)?.tags.length) throw new Error("Missing article tags: " + path);
  }
  const news = [...published.values()]
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
    .map((item) => ({
      ...item,
      href: item.path.split("/").map(encodeURIComponent).join("/"),
      topics: editorial.topics.filter((topic) => topic.tags.some((tag) => item.tags.includes(tag))),
    }));
  const featureArticle = news.find((item) => item.path === editorial.feature?.article);

  const glossaryIndex = required(pages.get(glossaryPage), byClass("glossary-term-index"), "glossary index");
  if ([...elements(glossaryIndex, byClass("glossary-term-index-item"))].length !== terms.size) {
    throw new Error("Unexpected number of published glossary terms");
  }
  for (const [id, { slug }] of terms) {
    const page = pages.get(slug + ".html");
    if (attr(find(page, byClass("glossary-term")), "id") !== id) throw new Error(`Missing term: ${id}`);
    required(page, byClass("topic-links"), `tags for ${id}`);
    required(page, byClass("article-sources"), `sources for ${id}`);
  }
  const idsByPage = new Map();
  for (const [path, document] of pages) {
    const ids = new Set();
    for (const node of elements(document, (element) => attr(element, "id") !== undefined)) {
      ids.add(attr(node, "id"));
    }
    idsByPage.set(path, ids);
  }
  for (const [path, document] of pages) {
    const backlinks = new Set(elements(find(document, byClass("glossary-references")), byTag("a")));
    for (const link of elements(document, byTag("a"))) {
      const url = URL.parse(attr(link, "href"), localOrigin + path);
      if (url?.origin !== portalOrigin) continue;
      if (!url.pathname.startsWith("/term-") && !backlinks.has(link)
        && !url.pathname.startsWith("/topics/") && !path.startsWith("topics/")) continue;
      const targetIds = idsByPage.get(decodeURIComponent(url.pathname.slice(1)));
      if (!targetIds || (url.hash && !targetIds.has(decodeURIComponent(url.hash.slice(1))))) {
        throw new Error(`Broken internal link in ${path}: ${url.href}`);
      }
    }
  }

  function setContent(node, markup) {
    node.childNodes = parseFragment(node, markup).childNodes;
    for (const child of node.childNodes) child.parentNode = node;
  }

  function appendContent(node, markup) {
    const children = parseFragment(node, markup).childNodes;
    for (const child of children) child.parentNode = node;
    node.childNodes.push(...children);
  }

  function prependContent(node, markup) {
    const children = parseFragment(node, markup).childNodes;
    for (const child of children) child.parentNode = node;
    node.childNodes.unshift(...children);
  }

  for (const [path, document] of pages) {
    const prefix = path === "404.html" ? "/" : "../".repeat(path.split("/").length - 1) || "./";
    const head = required(document, byTag("head"), "head");
    const header = required(document, byClass("site-header"), "site header");
    const main = required(document, byTag("main"), "main content");
    const footer = required(document, byClass("site-footer"), "site footer");
    const guide = articles.get(path)?.tags.includes("technical-guides");
    const body = guide ? find(main, byClass("article-body")) : undefined;
    const commands = [...elements(body, (node) => node.tagName === "pre" &&
      node.childNodes.some((child) => child.tagName === "code" && hasClass(child, "language-sh")))];
    for (const command of commands) {
      const parent = command.parentNode;
      command.attrs.push({ name: "tabindex", value: "0" });
      const [panel] = parseFragment(parent,
        '<figure class="command-block"><figcaption>シェルコマンド</figcaption></figure>',
      ).childNodes;
      command.parentNode = panel;
      panel.childNodes.push(command);
      panel.parentNode = parent;
      parent.childNodes[parent.childNodes.indexOf(command)] = panel;
    }
    let active = path;
    if (guide) active = guidePage;
    else if (articles.get(path)?.tags.includes("events")) active = eventPage;
    else if (find(main, byClass("glossary-term-page"))) active = glossaryPage;
    else if (articles.has(path) || /^(archive|tag|page)\//.test(path)) active = "index.html";

    let script = "";
    if (path === "faq.html") script = "faq-search.mjs";
    else if (path === "index.html" && news.length) script = "news-feed.mjs";
    else if (commands.length || find(body, byClass("prompt-preview"))) script = "article-copy.mjs";
    const hasMarkStyles = Boolean(find(head, (node) => node.tagName === "link" && attr(node, "href")?.includes("assets/sorane-mark.css")));
    const markStyles = guide && !hasMarkStyles
      ? `<link rel="stylesheet" href="${prefix}assets/sorane-mark.css">`
      : "";
    appendContent(head, `${markStyles}<link rel="stylesheet" href="${prefix}assets/news-edition.css">${script ? `<script type="module" src="${prefix}assets/${script}"></script>` : ""}`);
    setContent(header, siteHeader(prefix, active, path, site));
    const footerMetadata = find(footer, byClass("site-footer-meta"));
    const footerInfo = find(footer, byClass("site-footer-info"));
    setContent(footer, siteFooter(
      prefix,
      pages.has("archive/index.html"),
      footerInfo ? serializeOuter(footerInfo) : "",
      site.title,
    ));
    if (footerMetadata) {
      footerMetadata.parentNode = footer;
      footer.childNodes.push(footerMetadata);
    }

    if (path === "index.html") {
      setContent(main, frontPage(news, editorial, pages.has("archive/index.html"), featureArticle));
      const homeSections = [
        [byClass("feed-feature"), "feed-feature-title", "注目の記事"],
        [node => attr(node, "id") === "news-latest", "news-latest", "新着順"],
        [node => attr(node, "id") === "news-stories", "news-stories", "話題別"],
        [byClass("feed-resources"), "reference-links-title", "実装・運用リファレンス"],
      ];
      registerLists(path, homeSections.flatMap(([match, id, title]) => {
        const section = find(main, match);
        return section ? [{ id, title, html: serializeOuter(section) }] : [];
      }));
    } else if (path === guidePage || path === eventPage) {
      const isGuidePage = path === guidePage;
      const label = isGuidePage ? "technical guides" : "events";
      const tag = isGuidePage ? "technical-guides" : "events";
      const listId = isGuidePage ? "guides-list" : "events-list";
      const listTitle = isGuidePage ? "技術解説の記事一覧" : "イベントの記事一覧";
      const reference = required(main, byClass("reference-page"), `${label} page`);
      // The page introduction already covers the metadata summary.
      const refHeader = required(reference, byClass("reference-header"), `${label} header`);
      refHeader.childNodes = refHeader.childNodes.filter((node) => !hasClass(node, "reference-description"));
      const items = news.filter((item) => item.tags.includes(tag));
      const listing = `<section id="${listId}" aria-label="${listTitle}">${feedList(items, 2)}</section>`;
      appendContent(reference, listing);
      registerLists(path, [{ id: listId, title: listTitle, html: listing }]);
    } else if (path === "faq.html") {
      const faqPage = required(main, byClass("faq-page"), "FAQ page");
      const faqHeader = required(faqPage, byClass("faq-header"), "FAQ header");
      appendContent(faqHeader, faqControls(faq));
      const questions = [...elements(faqPage, byClass("faq"))];
      if (questions.length !== faq.entries.size) throw new Error("FAQ output has a different question count from the catalogue");
      for (const question of questions) {
        const id = attr(question, "id");
        const entry = faq.entries.get(id);
        if (!entry) throw new Error(`FAQ output has an unknown question: ${id}`);
        question.attrs.push({ name: "data-faq-topic", value: entry.topic });
        question.attrs.push({ name: "data-faq-answer", value: entry.answer });
        question.attrs.push({ name: "data-faq-keywords", value: entry.keywords.join(" ") });
        const topic = faq.topics.get(entry.topic).title;
        prependContent(question, `<p class="faq-topic-label">${html(topic)}</p>`);
      }
      const directory = faqSourceDirectory(faq);
      appendContent(faqPage, directory);
      registerLists(path, [{ id: "faq-sources", title: "収録したFAQの原典とデータ", html: directory }]);
    } else if (path === "search.html") {
      const intro = find(main, byClass("search-intro"));
      const search = required(main, byClass("search"), "search interface");
      setContent(main, `<header class="page-heading"><h1>サイト内検索</h1>${intro ? serializeOuter(intro) : ""}</header>`);
      search.parentNode = main;
      main.childNodes.push(search);
    } else if (articles.has(path)) {
      const article = articles.get(path);
      const articlePage = find(main, byClass("article-page"));
      const articleHead = find(articlePage, byTag("header"));
      const meta = find(articleHead, byClass("article-meta"));
      const time = find(meta, byTag("time"));
      const formattedDate = dateLabel(attr(time, "datetime"));
      if (formattedDate) setContent(time, formattedDate);
      if (meta && article.publisher) {
        prependContent(meta, `<span class="news-publisher">${html(article.publisher)}</span>`);
      }
      const titleIndex = articleHead.childNodes.findIndex(byTag("h1"));
      if (article.lead && titleIndex >= 0) {
        const [lead] = parseFragment(articleHead, `<p class="article-lead">${html(article.lead)}</p>`).childNodes;
        lead.parentNode = articleHead;
        articleHead.childNodes.splice(titleIndex + 1, 0, lead);
      }
      appendContent(
        articlePage,
        '<p class="article-license">この記事のオリジナル部分は <a rel="license" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> で再利用できます。' +
        ` <a href="${prefix}license.html">適用範囲と出典表示</a></p>`,
      );
    } else {
      for (const row of elements(main, byClass("blog-list-item"))) {
        const item = listItem(row, path, byClass("blog-list-title"));
        if (!item) continue;
        setContent(row, `${newsMeta(item)}
          <h2><a class="blog-list-title" href="${html(item.href)}">${html(item.title)}</a></h2>
          ${feedSummary(item, { includeBody: true })}
          ${feedSources(item)}`);
      }
    }

    // The selected tab already identifies the section visually. Keep the heading for screen readers.
    if (sections.some(([href]) => href === path)) {
      const heading = required(main, byTag("h1"), `section heading in ${path}`);
      const classes = heading.attrs.find((entry) => entry.name === "class");
      if (classes) classes.value += " visually-hidden";
      else heading.attrs.push({ name: "class", value: "visually-hidden" });
    }

    if (path === "404.html") {
      // Cloudflare serves this document at the requested URL, including nested paths.
      for (const node of elements(document, (element) => element.attrs?.some((entry) => entry.name === "href" && entry.value.startsWith("./")))) {
        const href = node.attrs.find((entry) => entry.name === "href");
        href.value = href.value.replace(/^\.\//, "/");
      }
    }

    await writeFile(join(outDir, path), serialize(document));
  }
  const offlineArticles = new Set(news.slice(0, recentLimit).map((item) => item.path));
  if (featureArticle) offlineArticles.add(featureArticle.path);
  return [...offlineArticles];
}
