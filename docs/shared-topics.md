# PQC移行メモの共通タグを運用する

[タグ一覧](https://pqc.sorane.dev/topics/index.html) は、ある主題のニュースから実装上の疑問、原典、用語の定義へ行き来するための入口です。たとえば [TLS](https://pqc.sorane.dev/topics/tls.html) を開くと、次の4種類の項目が並びます。

| 種類 | 編集する場所 | 公開例 |
| --- | --- | --- |
| 記事・技術解説 | [記事のMarkdown](../content/portal-tls.md) の `tags` | [このサイトのTLS実測](https://pqc.sorane.dev/portal-tls.html) |
| FAQ | [faq.json](../data/faq.json) の `entries[]` の `tags` | [TLS 1.3とハイブリッド鍵交換](https://pqc.sorane.dev/faq.html#tls13-pqc) |
| 関連文書 | [documents.json](../data/documents.json) の `documents[]` の `tags` | [RFC 10024の書誌情報](https://pqc.sorane.dev/cms-documents.html#rfc-10024) |
| 用語 | [用語のMarkdown](../content/term-x25519mlkem768.md) の `tags` | [X25519MLKEM768](https://pqc.sorane.dev/term-x25519mlkem768.html) |

質問や文書のタイトルを直しても、既存のリンクから同じ項目に到達できるように、各レコードの `id` と用語の `term_id`、公開ファイル名を維持します。タグの固定IDは主題を識別します。用語の定義や原典そのものを指すリンクには個別のURLを使ってください。

## 原稿にタグを付ける

1. [sorane.yaml](../sorane.yaml) の `build.topics` から読者がその項目を探すときに使う主題を選びます。たとえばTLSの鍵交換なら `tls` と `key-exchange` です。技術名が本文に一度登場しただけなら、必要に応じて用語へのリンクを付けます。
2. 表示名やグループ名ではなく、辞書のキーを配列に入れます。Markdownのフロントマターでは `tags: [tls, key-exchange]`、JSONの各項目では `"tags": ["tls", "key-exchange"]` と書きます。既存のタグは主題に該当する限り残します。
3. FAQの `terms` には関連する用語ID、`sources` には原典IDを指定します。どちらもタグとは独立しています。FAQの `keywords` は読みや表記の違いを検索で吸収するために使います。
4. ニュースの `technical-guides` と `events` はそれぞれ技術解説とイベントの掲載先を決めます。これらを外すと該当タブの一覧からも外れます。

### 一覧の絞り込みとの関係

- [新着一覧のトピック](../data/news-feed.json) は `topics[].tags` のいずれかに該当する記事をまとめます。新しいタグを辞書に登録しても、この選択肢には自動追加されません。
- [FAQの分野](../data/faq.json) は質問ごとに一つの `topic` を使います。たとえば「TLS・証明書」の分野には、証明書の管理を主題にした質問も含まれます。
- 既存の `?topic=...` は各一覧の絞り込み条件です。4種類を横断して共有するときは `/topics/tls.html` を使います。用語だけを先頭に表示するリンクは [同じページの用語集見出し](https://pqc.sorane.dev/topics/tls.html#glossary-term) です。

## 辞書を変更する

同じ意味のタグがないかを先に確認し、技術・運用・国や地域など複数の軸を組み合わせて表せる場合は既存IDを併用します。新しい主題が必要な場合は `build.topics` に固定IDと表示名を登録し、該当する原稿にも同時に指定します。

```yaml
build:
  topics:
    signatures: { group: 暗号技術, title: 署名, archive_tag: 署名 }
```

この例で「デジタル署名」に改名する場合は `title` だけを変更します。`signatures` が横断ページのURLを、`archive_tag` が既存の記事専用アーカイブのURLを維持します。`group` はタグ一覧での掲載位置を変えます。旧名を原稿の入力候補として残す場合は `aliases` が使えます。

タグの統合・廃止時は `git grep -n -w signatures -- content data sorane.yaml` などで参照元を確認します。最後の公開項目を外すとタグページが消えるため、必要な旧URLは [公開ビルド](../tools/build-public.mjs) が出力する `_redirects` に転送を用意し、配信後に確認します。別名の指定だけでは旧URLは転送されません。

## ビルドから公開まで

1. [関連文書の生成](../tools/render-catalog.mjs) と [FAQの生成](../tools/render-faq.mjs) がJSONから各見出しの `{#id}` と `section_tags` を組み立てます。生成物の `content/cms-documents.md`、`content/faq.md`、`dist/` は直接編集しません。
2. [soraneSitesの共通タグ機能](https://github.com/sorane-dev/sites/blob/9692564b3cf247315b13edf7b15ef9ac54f10204/docs/shared-topics.md) が公開項目を集計し、タグページと個別項目へのリンクを生成します。件数は記事・質問・文書・用語の単位で数えます。全文検索の分割数には左右されません。
3. [タグの検査](../tools/verify-topics.mjs) が辞書、検索索引、WebMCPのIDを照合します。[サイトの整形処理](../tools/render-news-edition.mjs) がリンク先を検査し、最終的にタグページもPWAのキャッシュに加えます。過去の全記事がオフラインで読めるとは限りません。

[ローカルプレビューの準備](../README.md#ローカルプレビュー) を済ませ、[公開ワークフロー](../.github/workflows/site.yml) の `SORANE_SITES_COMMIT` と `SORANE_MARK_COMMIT` に対応するチェックアウトを指定します。次は両リポジトリが隣にある場合の例です。

```sh
SORANE_SITES_REPO=../sites SORANE_MARK_REPO=../mark node --conditions=sorane-source tools/build-public.mjs
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

[ローカルのタグ一覧](http://127.0.0.1:4173/topics/index.html) からタグを選び、意図した項目が1回ずつ並ぶこと、FAQや文書の該当箇所へ直接移動できること、項目のタグから戻れることを確認します。改名時は元のURLも確認します。

| エラー | 確認する場所 |
| --- | --- |
| `Unknown topic` または `Unknown feed tag` | 辞書のキーと原稿・新着フィルターの綴り |
| `Ambiguous topic name` | 全半角・大文字小文字を揃えたときに重複する表示名や別名 |
| `section_tags anchor` | 質問や文書のIDの重複、タグの欠落、見出しのIDとの不一致 |
| `Inconsistent topic IDs` | 該当URLと見出しIDに対する `dist/assets/search-index.json` の `chunks` と `dist/assets/webmcp-content.json` の `pages`・`sections` |

通常の編集はPQC移行メモのPRにまとめます。生成側の機能変更が必要な場合は先にsoraneSitesでマージし、そのコミットをPQC移行メモのワークフローに固定します。PQC移行メモのmainへのマージ後は署名・配信ジョブの完了を確認し、冒頭の公開リンクで再確認します。
