# PQC移行メモ

実装・運用を担う技術者向けの試作です。ニュースの収集起点は2026年12月1日 00:00 JSTです。公開時期の古い現行規格やガイドは、重要文書台帳に加えます。初期掲載ニュースは原典を確認した選集です。

記事の訂正や掲載候補の情報提供は [GitHub Issues](https://github.com/sorane-dev/pqc/issues/new/choose) で受け付けます。対象ページのURLと、参考となる公開資料を添えてください。記事や用語集の修正はプルリクエストでも提案できます。

自作コードには `MIT OR Apache-2.0`、ニュースと技術解説のオリジナル部分には `CC BY 4.0` を適用しています。適用範囲は [LICENSE.md](LICENSE.md) を参照してください。

## ローカルプレビュー

soraneSitesのチェックアウトとNode.jsが必要です。CIは `.node-version` と `.github/workflows/site.yml` に記載したsoraneSitesのコミットを使います。ローカルで別のsoraneSitesチェックアウトを使う場合は、依存関係をインストールし、そのディレクトリを `SORANE_SITES_REPO` で指定します。

技術解説のフェンスはsoraneMarkで描画します。既定のチェックアウトは `../mark` です。別の場所にある場合は `SORANE_MARK_REPO` を指定します。確認する版はCIの `SORANE_MARK_COMMIT` に記録しています。チェックアウト先で `cargo build --locked --no-default-features --features diagrams,specifications --bin sorane-render` を実行してください。ビルド済みのバイナリは `SORANE_MARKUP_BIN` で指定できます。

```sh
node --conditions=sorane-source tools/build-public.mjs
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

`data/documents.json` が重要文書台帳の初期データで、同じデータから公開ページを生成できます。`data/sources.json` には情報源と起点日を入れています。購読先を確認した情報源には `feed` も記録します。

公開用ビルドは、soraneSitesが生成した記事と月別アーカイブをもとに、トップの新着30件を組み立てます。話題別では、`data/news-feed.json` の `stories` に記事の公開パスを指定して、複数の発表を一つの話題として掲載できます。まだ話題に登録していない新着記事は「個別のニュース」に並びます。同ファイルの `topics` は、記事の `tags` とトップで絞り込むトピックとの対応です。

トップのアイキャッチに載せる記事は、`data/news-feed.json` の `feature.article` に公開パスを指定します。`title` で短い見出しを設定でき、`artwork` には同梱する図のパス `src` と代替テキスト `alt` を指定します。

各ニュースの `description` には、何が起きたかを短く伝えるリードを書きます。トップの新着順・話題別ではリードと原典リンクを表示し、記事ページではリードの下に本文を掲載します。月別アーカイブと記事専用タグアーカイブでは、短い記事の本文も読めます。

FAQの原稿は `data/faq.json` に保存します。`entries` で質問・回答・検索語を編集し、`sources` のIDで原典と確認日を関連付けます。質問のIDは既存のリンクで使うため維持します。`node --conditions=sorane-source tools/build-public.mjs` で `content/faq.md`、公開ページ、出典付きJSONを生成します。FAQの検索は掲載済みの質問・回答・検索語をブラウザー内で照合し、`?q=...&topic=...` で検索条件を共有できます。

原典の改定が分かったら、`node tools/faq-source-impact.mjs nccoe asd-vendors` のように出典IDを指定すると、参照しているFAQを重複なく確認できます。原典を読み直して、必要な回答と出典の確認日を更新します。

スタイルは `assets/news-edition.css`、表示の切り替えとURLへの条件保存は `assets/news-feed.mjs` にあります。`?view=stories&topic=pki` のようなURLで表示条件を共有できます。

## 共通タグ

[共通タグの運用ガイド](docs/shared-topics.md) に、TLSを例にした編集手順、改名時のURL維持、生成と検証、エラーの調べ方をまとめています。

記事、技術解説、用語はMarkdownの `tags`、FAQは `data/faq.json` の各質問、関連文書は `data/documents.json` の各文書の `tags` に、`sorane.yaml` の `build.topics` で定義したIDを配列で指定します。例えばTLSの鍵交換を扱う項目には `["tls", "key-exchange"]` を付けます。本文で言及しただけの用語は通常のリンクに留めます。

- 表示名は `title`、タグ一覧の分類は `group` で調整します。公開後のIDと旧記事アーカイブの名前 `archive_tag` は維持します。
- 新しいタグは既存のタグや複数タグの組み合わせで表現できるか確認してから登録します。国・地域や製品のタグは、その国の制度や製品自体が主題の場合に付けます。
- ニュースの `topics` は共通タグを組み合わせた一覧用フィルターです。FAQの `topic` は従来の分野別メニューを維持するための値です。既存のフィルターURLは残ります。
- `topics/tls.html` から `faq.html#tls13-pqc` や `cms-documents.html#rfc-10024` に直接移動できます。質問・文書の改題時はIDを維持します。タグと用語のIDは別々に管理します。

公開用ビルドでタグの登録、項目のリンク先、検索索引とWebMCPのタグを照合します。生成された `content/faq.md` と `content/cms-documents.md` の `section_tags` は直接編集しません。

## 用語集

`content/term-<id>.md` に1語ずつ `type: glossary-term` で定義します。`term_id` とファイル名の `<id>` は一致させ、公開後は固定します。表記を改めるときは `title` を変更します。定義の要約は `description`、原典のURLと表題は `sources` に記載します。用例は [ML-KEM](content/term-ml-kem.md) にあります。

記事や別の用語からは `[ML-KEM](term-ml-kem.md)` と書きます。FAQでは `data/faq.json` の該当の質問に `"terms": ["ml-kem", "ml-dsa"]` を指定します。ビルド時に通常のMarkdownリンクに展開し、用語ページに記事や質問への戻り先を表示します。用語の初出や補足が必要な箇所に明示的にリンクを付けます。

一覧は `glossary/terms/index.html`、個別ページは `term-<id>.html` です。一覧から取得できる `okf/glossary.tar.gz` は、索引と公開用語の原稿を含むOKF 0.3バンドルです。

## PWAとWebMCP

このサイトのPWAとWebMCPは `sorane.yaml` で有効になります。最初のオンライン訪問で保存が完了すると、トップ、新着記事（最大30件）、FAQ、用語集、関連文書、情報源、サイト内検索をオフラインで開けます。アプリのインストールは、対応ブラウザーのメニューから行います。

WebMCPに対応したブラウザーには、公開ページを検索する `search_site` と、本文・出典・AI生成表示を取得する `read_page` を提供します。サイト独自の検索UIからも、従来どおりFAQを検索できます。

公開用ビルドの最後に、整形後のページとFAQデータ、関連する資産を含めてオフライン用のキャッシュを生成します。公開時は、PWAを実装したsoraneSitesの版を `.github/workflows/site.yml` に固定します。

初期デザインで使用した `assets/network-fiber.webp` は組み込みImageGenで生成したイメージ画像です。

> Use case: photorealistic-natural. A wide 3:2 photographic cover illustration for a Japanese technical newsroom about the transition to post-quantum cryptography. Macro editorial photograph of real optical fiber patch cables curving across a dark server rack, with a tiny number of warm amber status LEDs. The curving light-blue fibers should read at thumbnail size, with the main curve diagonal across center. Midnight petrol blue, cool steel, delicate cyan highlights with natural grain and restrained dramatic directional light. Credible network infrastructure photographed for a serious engineering publication. Clean composition, no humans, no padlocks, no shields, no logos, no words, no graphics overlaid, no watermark. The photo will be cropped as a wide 2.65:1 banner mostly through the vertical center.

## 公開

`https://pqc.sorane.dev/` は、soraneSitesで生成した `dist/` をCloudflare Workers Static Assetsから配信します。記事のMarkdownと `data/` が原稿です。FAQ、重要文書、情報源のMarkdownはビルド時に生成します。

プルリクエストでビルドと配信パッケージを検証します。`main` へのプッシュでは、ビルドした成果物を既存のWorker `sorane-pqc-portal` に公開し、稼働中のバージョンと公開データを確認します。公開設定はリポジトリ変数 `CLOUDFLARE_ACCOUNT_ID` と、対象WorkerのEditor権限を持つリポジトリシークレット `CLOUDFLARE_API_TOKEN` を使います。

CIは、配信ファイルのSBOM、ジェネレーターのロックファイルから作ったSBOM、CBOM、配信ファイルのSHA-256一覧と署名済みビルド来歴を `/build-evidence/` に出力します。デプロイはCIの `pqc-portal-dist` を受け取り、来歴の署名、作成したワークフローとコミット、一覧に記録されたファイルを照合してから公開します。CBOMのTLS項目には `data/tls-observations.json` の測定日時とクライアントを記載します。

本番の来歴を署名すると、GitHub Actionsで使ったリポジトリ名がSigstoreの公開透明性ログに記録されます。来歴の対象は `site-manifest.json` を含む `pqc-portal-dist` 内の各ファイルです。

## soraneSitesのCMSで試す

CMS機能入りの管理Worker環境で、最初にこのサイトの基準コミットをビルドしてください。サイト管理画面の「ニュース・情報源」で起点日を保存し、`data/sources.json` で `feed` がある情報源を登録できます。「重要文書」のJSON取り込みに `data/documents.json` を入力できます。

最初の取得で見える期間はフィードによって異なります。収集対象日にさかのぼる場合は、発行元のリリース一覧や公式のアーカイブでも確認します。日付のある原典は日本時間で起点日以降を候補にし、日付未確認のものは記事の編集時に公表日を確認します。
