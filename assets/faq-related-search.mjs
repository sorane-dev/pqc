// SPDX-License-Identifier: MIT OR Apache-2.0

const segmenter = typeof Intl.Segmenter === "function"
  ? new Intl.Segmenter("ja", { granularity: "word" }) : null;
const stop = new Set("こと もの ため 場合 方 する した すれ でき できる です ます ある あり でした いく いる おり なる なり なっ ない おく いい どう どこ いつ まで から など による ついて 知り 教え ください くだ さい でしょう".split(" "));
const fieldWeights = [3, 1, 1];
const lengthWeights = [0.45, 0.75, 0.45];

function words(value, normalize) {
  if (!segmenter) return [];
  return Array.from(segmenter.segment(normalize(value)), ({ segment, isWordLike }) =>
    isWordLike && (segment.length > 1 || /\p{Script=Han}/u.test(segment)) && !stop.has(segment) ? segment : null,
  ).filter(Boolean);
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function relatedTerms(query, normalize, aliases) {
  const terms = new Set(words(query, normalize));
  if (!aliases?.size) return { terms, expansion: new Set() };
  const original = query.normalize("NFKC");
  const pattern = new RegExp([...aliases.keys()].map(escapeRegExp).join("|"), "g");
  const expanded = original.replace(pattern, (word) => ` ${aliases.get(word)} `);
  return {
    terms,
    expansion: expanded === original ? new Set() : new Set(words(expanded, normalize)),
  };
}

export function buildRelatedIndex(records, normalize) {
  const fields = records.map(({ question, answer, detail, keywords }) =>
    [question, answer.slice(0, 500), [detail, keywords].filter(Boolean).join(" ")].map((field) => words(field, normalize)));
  const averages = fieldWeights.map((_, i) =>
    fields.reduce((sum, doc) => sum + doc[i].length, 0) / fields.length || 1);
  const postings = new Map();
  for (const [order, doc] of fields.entries()) {
    const frequencies = new Map();
    for (const [i, tokens] of doc.entries()) {
      const weight = fieldWeights[i] / (1 - lengthWeights[i] + lengthWeights[i] * tokens.length / averages[i]);
      for (const word of tokens) frequencies.set(word, (frequencies.get(word) ?? 0) + weight);
    }
    for (const [word, frequency] of frequencies) {
      if (!postings.has(word)) postings.set(word, []);
      // Store each document's length-adjusted BM25F contribution as a scaled integer.
      postings.get(word).push(order, Math.round(1e4 * frequency / (frequency + 1.2)));
    }
  }
  return Object.fromEntries(postings);
}

export function rankRelated(postings, count, { terms, expansion }) {
  function rank(words) {
    const scores = new Float64Array(count);
    const matches = new Uint8Array(count);
    for (const word of words) {
      if (!Object.hasOwn(postings, word)) continue;
      const docs = postings[word];
      const frequency = docs.length / 2;
      const weight = Math.log1p((count - frequency + 0.5) / (frequency + 0.5));
      for (let i = 0; i < docs.length; i += 2) {
        const record = docs[i];
        scores[record] += weight * docs[i + 1];
        matches[record]++;
      }
    }
    const minimum = Math.min(words.size, 2);
    const ranks = [];
    if (!minimum) return ranks;
    for (let record = 0; record < count; record++) {
      if (matches[record] >= minimum) ranks.push([record, scores[record]]);
    }
    return ranks
      .sort((a, b) => b[1] - a[1] || a[0] - b[0]);
  }

  const original = rank(terms);
  if (!expansion.size) return original.map(([record]) => record);
  const combined = new Map();
  for (const results of [original.slice(0, 50), rank(expansion).slice(0, 50)]) {
    for (const [rank, [record]] of results.entries()) {
      combined.set(record, (combined.get(record) ?? 0) + 1 / (31 + rank));
    }
  }
  return [...combined].sort((a, b) => b[1] - a[1]).map(([record]) => record);
}
