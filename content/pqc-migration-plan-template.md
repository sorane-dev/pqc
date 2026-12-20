---
type: article
title: "PQC移行計画の雛形と記入例：PQC移行メモと空音プロダクト5件の履歴から"
description: "どの組織でもコピーして使えるPQC移行計画の雛形と、PQC移行メモ・soraneSites・soraneDocs・soraneSend・mojiの5プロダクトを記入例にした移行台帳・完了実績（公開PR証跡付き）・外部待ちの残課題を整理します。"
timestamp: '2026-12-20'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: "sorane-dev各リポジトリの公開PR・コミット履歴および本サイトの実測記事をもとに、AIが執筆しました。"
tags: [technical-guides, migration, inventory, cbom, operations]
sources:
  - resource: https://github.com/sorane-dev/pqc
    title: sorane-dev/pqc（PQC移行メモ）
  - resource: https://github.com/sorane-dev/sites
    title: sorane-dev/sites（soraneSites）
  - resource: https://github.com/sorane-dev/docs
    title: sorane-dev/docs（soraneDocs）
  - resource: https://github.com/sorane-dev/send
    title: sorane-dev/send（soraneSend）
  - resource: https://github.com/sorane-dev/moji
    title: sorane-dev/moji（文選・行政事務標準文字）
  - resource: https://www.ncsc.gov.uk/guidance/pqc-migration-timelines
    title: 英国NCSC・PQC移行日程ガイド
  - resource: https://www.nccoe.nist.gov/applied-cryptography/migration-to-pqc
    title: NIST NCCoE・PQC移行プロジェクト
---

## この記事の使い方

[移行ガイド](migration-guide.md)で整理した「トリアージ・3層棚卸し・待つ領域 vs 乗り換える領域」を、1本の計画書へ落とし込むための**汎用テンプレート（Part 1）**と、公開リポジトリのPR・コミット履歴で完了時期を検証できる**記入例（Part 2）**をセットでまとめます。

空欄の雛形だけでは「どこまで書けば現場で回るか」「完了したもの、標準待ちのもの、あえて個別改修しないものをどう並べればよいか」が見えにくいため、Part 2では空音プロジェクトの5プロダクト（`PQC移行メモ`・`soraneSites`・`soraneDocs`・`soraneSend`、および低優先の対比サンプルとして`moji`）を記入例として掲載します。調査時点は2026年12月20日（日本時間）です。なお、`soraneSend`は公式README上でworking prototype（本番運用前の試作・評価段階）と位置づけられており、完了実績はプロトタイプ実装としての証跡です。

## Part 1：そのまま使えるPQC移行計画の雛形

以下のMarkdownを自組織のWikiやリポジトリへコピーして、システム一覧と目標期限から埋めていきます。

```markdown
# PQC移行計画（<組織名 / 対象範囲>）

- 最終更新日：YYYY-MM-DD
- 責任者 / 担当部署：<氏名・役割>
- 参照する標準・ガイドライン：<例：CRYPTREC、NIST IR 8547、英国NCSC、EU/各国ロードマップ>
- 目標期限：
  - 高リスク / 長期秘匿システム：YYYY年（例：2030〜2031年）
  - 全システム・製品：YYYY年（例：2035年）
- 見直し周期：<例：四半期ごと、または主要標準・研究動向の更新時>

## 1. 対象システム別トリアージ台帳

| システム名 | 類型 | 目標期限前の廃止・更改予定 | 4レーン区分 | データ秘匿期間 / HNDLリスク | 対向調整要否 | 現在の状態 |
| --- | --- | --- | --- | --- | --- | --- |
| <例：公開Web> | 静的サイト / API | 継続運用 | ③ 個別改修の本丸 | 低〜中 | 自社完結 | 鍵交換完了 / 証明書待ち |
| <例：基幹DB> | 業務システム | 2028年更改予定 | ② 更改RFPへ組込 | 高（10年以上） | ベンダー調整要 | RFP要件作成中 |
| <例：旧SSO> | 認証基盤（SAML） | 2029年更改予定 | ② 更改時にOIDC化 | 中 | 利用SaaS調整要 | 移行先選定中 |
| <例：旧ファイルサーバー> | レガシー | 2027年廃止予定 | ① 対象外（例外確認） | 長期保管あり | 自社完結 | バックアップのみ別途確認 |

※4レーン区分：①期限前に廃止予定（対象外）／②期限前にリプレース予定（RFP・設計へ組込）／③期限までにリプレースが来ない（詳細CBOM・個別改修の本丸）／④更改未定・EOSL超過のレガシー（暫定措置＋撤去前倒し）

## 2. 層別アクション計画と完了条件

| 層 | 主な実施項目 | 完了条件（証跡） | 目標時期 | 担当 | 状態 |
| --- | --- | --- | --- | --- | --- |
| 通信（TLS / SSH / VPN） | TLS 1.3有効化、ハイブリッド鍵交換（X25519MLKEM768等）、オリジン間・SSH点検 | OpenSSL 3.5+ / 実測ログで交渉グループ・証明書検証結果を記録 | YYYY-MM | <担当> | 未着手 / 進行中 / 完了 |
| 棚卸し（SBOM / CBOM） | 静的スキャン＋実測観測＋ベンダー回答を統合し、閲覧・更新台帳を整備 | CycloneDX JSON、乖離チェック結果、担当・期限・判断入り台帳の生成 | YYYY-MM | <担当> | 未着手 / 進行中 / 完了 |
| 署名・証明書・PKI | 公開/内部PKI、HSM/KMS、文書署名・タイムスタンプの置換または自動化 | テストベクター・相互運用試験、ACME更新自動化、CI検証ログ | YYYY-MM | <担当> | 未着手 / 進行中 / 完了 |
| 標準待ち・XML系の扱い | 独自URI採用の禁止、更改時のOIDC/JOSE・CBOR/COSE・PDF/CMSへの乗り換え方針 | RFP方針・台帳上の「標準待ち（ブロック）」ラベル付与 | YYYY-MM | <担当> | 未着手 / 進行中 / 完了 |

## 3. 標準・外部待ちの追跡リスト

| 領域 | ブロック理由 | 当面の暫定策・回避策 | 再開トリガー（追跡対象） | 担当 |
| --- | --- | --- | --- | --- |
| 公開WebのPQC証明書 | 提供・ブラウザ信頼チェーン待ち | 鍵交換先行＋ACME更新自動化・短命化 | MTC（PLANTS WG）承認・CA提供開始 | <担当> |
| XML署名・暗号化（SAML等） | W3C WG解散・担い手不在 | 独自URI不使用、TLS 1.3 PQC保護、更改時にOIDC/JOSE/COSE/PDFへ寄せる | W3C / IETFでの担当WG割当 | <担当> |
| <外部製品・クラウド等> | ベンダー更新待ち | ネットワーク分離・VPN/Tunnel保護 | ベンダーの対応版リリース日公表 | <担当> |

## 4. 計画の見直し・切り替え条件（通常 / 加速 / 緊急）

- **リプレース遅延時**：②（更改前提）の案件が予定より6か月以上遅れた場合、③（個別改修）へ戻して暫定措置を追加する。
- **加速トリガー**：参照ガイダンスの廃止期限前倒し、主要ブラウザ・クラウドの互換要件変更、暗号研究の重大進展。
- **緊急対応（break glass）**：利用中アルゴリズムの実用的危殆化が公表された場合に、24時間以内で影響確認・外部境界遮断・暫定保護へ切り替える連絡網と手順を別紙で保持する。
```

AIを使って自組織向けの初稿を起案したい場合は、以下のプロンプトとシステム一覧表を一緒に渡せます。

```prompt title="自組織のPQC移行計画を雛形から起案する"
以下のシステム一覧・更改予定・データ保持期間をもとに、PQC移行計画の初稿を作成してください。

作成時の条件:
1. 4レーン（①期限前に廃止、②期限前にリプレース、③期限までにリプレースが来ない、④更改未定・EOSL超過のレガシー）に振り分け、理由を1行で書くこと
2. 各アクションの「完了条件」を、コード実装ではなく実測ログ・CI・テストベクター・CBOM等の検証可能な証跡で書くこと
3. 標準化・ベンダー追随待ちの領域は「完了」に入れず、暫定策と再開トリガーを別表に切り出すこと
4. 入力にない情報（保持期間、更改時期、暗号方式など）は推測せず「未確認」と明記すること

[ここにシステム名・類型・廃止/更改予定・データ保持期間・対向連携の有無を貼り付ける]
```

## Part 2：記入例 — 空音プロダクト5件のPQC移行計画と実績

ここからは、公開リポジトリの履歴で完了日・PR番号を直接確認できる5つのプロダクト（**PQC移行メモ**、**soraneSites**、**soraneDocs**、**soraneSend**、**moji**）を、Part 1の雛形に当てはめた記入例です。静的サイト・配信基盤・デスクトップ/Web文書アプリ・組織間セキュア配信・そして「機密データを持たず個別改修を広げない公開配布系」という異なる類型が揃うため、自組織のシステムに当てはめやすくなっています。

### 1. ポートフォリオ全体のトリアージ台帳（2026年12月20日時点）

| プロダクト / リポジトリ | システム類型 | 主な暗号領域 | 現在の状態（完了済み vs 残課題） | 次の再開トリガー |
| --- | --- | --- | --- | --- |
| **PQC移行メモ**<br/>（[`sorane-dev/pqc`](https://github.com/sorane-dev/pqc)） | 静的サイト＋Cloudflare Workers | TLS 1.3鍵交換、配信[SBOM](term-sbom.md) / [CBOM](term-cbom.md)、[SLSA](term-slsa.md)来歴 | 鍵交換実測とCBOM・SLSA Build Level 3来歴公開は**完了**。公開Web証明書はECDSAのまま（**外部待ち**） | Cloudflare・主要ブラウザでのPQC公開証明書／[MTC](term-mtc.md)提供開始 |
| **soraneSites**<br/>（[`sorane-dev/sites`](https://github.com/sorane-dev/sites)） | OKF静的サイト生成器＋製品サイト | ビルド時SBOM/CBOM生成、来歴署名、静的配信 | 生成基盤と製品サイトでの公開は**完了**。後継SLSA attesterへの統一と公開証明書は**継続確認** | 後継attester移行検証、公開Web PQC証明書の提供開始 |
| **soraneDocs**<br/>（[`sorane-dev/docs`](https://github.com/sorane-dev/docs)） | Rust / GPUIオフィススイート＋PKI・CBOM・VC機能 | 配布BOM、PDF CMS署名（[ML-DSA](term-ml-dsa.md)-87）、CBOM移行台帳、実物PKI乖離チェック、MTC解析、長期署名危殆化タイムライン、SD-JWT / mdoc | CIのSBOM/CBOM生成、PDF分離CMS署名検証（ML-DSA-87）、PKI・CBOM可視化／台帳機能は**実装済み**。OOXML/ODFのXML署名、PDF PAdES形式化、HAIP/mdocのPQCプロファイル、OS側コード署名は**標準・外部待ち** | PDF Association / ISOの形式化、HAIP / ISO mdoc改訂、OS署名基盤のPQC対応 |
| **soraneSend**<br/>（[`sorane-dev/send`](https://github.com/sorane-dev/send)、プロトタイプ） | 分散文書配信基盤（TS / Rust / Go・COSE・`did:jwk`・PWA） | `X-Wing` / `ML-KEM-1024`、`ML-DSA-65/87`・`SLH-DSA`・`FN-DSA`（draft）、[CNSA 2.0](term-cnsa-2.md)プロファイル、ACVPベクター、RFC 3161 PQCタイムスタンプ、CBOM乖離検出、Lean 4検証 | プロトコル・3言語実装・監査機能は**プロトタイプ上で先行実装済み**。既定署名切替、本番運用監査、対向ウォレット（HAIP / mdoc）追随、WebCrypto標準化は**継続課題** | 既定暗号切替の相互運用検証、WebCrypto標準トラック化、HAIP / mdocのPQCプロファイル採用 |
| **moji**<br/>（[`sorane-dev/moji`](https://github.com/sorane-dev/moji)、低優先・対比サンプル） | 公開検索・Web KAGEエディター（Cloudflare Workers＋WASM＋D1）＋GitHub Releasesフォント配布 | エッジTLS 1.3鍵交換のみ（機密データ・独自暗号処理なし） | **低優先・当面の改修完了**。外部オリジンなしのCloudflare Workers直接配信により基盤側でTLS 1.3ハイブリッド鍵交換に対応。公開Web証明書は**外部待ち**（`moji.sorane.dev`のOpenSSL 3.5+直接実測・配布フォントの来歴付与は任意拡張） | Cloudflare・主要ブラウザでのPQC公開証明書／MTC提供開始、必要に応じたリリース来歴導入 |

### 2. 完了済みマイルストーンの履歴（公開PR・コミット証跡）

5プロダクトの公開PR履歴と構成を並べると、「①CIでのBOM基盤 → ②暗号アジリティ・PQC方式実装・台帳可視化 → ③公開ホスト実測・来歴署名・適合検証（および低優先システムの基盤TLS確認）」という順で進んでいることが分かります。

```mermaid alt="空音プロダクト5件のPQC移行タイムライン。2026年11月24日にsoraneDocsがCIでSBOM・CBOM生成を開始し、12月3日から9日にかけてsoraneSendが暗号アジリティ・ML-DSA/ML-KEM・CNSA 2.0・ONCD推奨整合を実装、soraneDocsがPDF ML-DSA-87署名やCBOM台帳・PKI乖離チェックを追加。12月13日にsoraneSitesとPQC移行メモがTLS実測とSLSA来歴公開を完了し、mojiはWorkers直接配信でTLS基盤対応済み（低優先・個別改修なし）。12月14日から19日にかけてSD-JWT/mdoc・台帳修正・RFC 3161 PQCタイムスタンプ・ACVPテストベクターへ進み、2027年以降の外部・標準待ち領域へ引き継いでいる。"
flowchart LR
  classDef done fill:#d9ead3,stroke:#38761d,color:#1e4620
  classDef wait fill:#fff2cc,stroke:#bf9000,color:#5c4a00

  M1["2026年11月24日<br/>【docs】CI SBOM/CBOM<br/>生成と差分整理"]:::done
  M2["2026年12月1〜9日<br/>【docs】PDF ML-DSA-87・CBOM台帳<br/>【send】X-Wing / ML-DSA / CNSA 2.0<br/>【sites】CBOM / PQC準備"]:::done
  M3["2026年12月13日<br/>【pqc】TLS実測・SLSA L3来歴<br/>【sites】製品サイトBOM・来歴公開<br/>【moji】Workers直接配信でTLS基盤対応"]:::done
  M4["2026年12月14〜19日<br/>【docs】台帳更新不具合修正<br/>【send】mdoc/SD-JWT・ACVP・<br/>RFC 3161 PQCタイムスタンプ"]:::done
  M5["2027年以降（継続・監視）<br/>公開Web証明書・MTC / PAdES形式化<br/>HAIP/mdoc / XML署名 / 本番監査"]:::wait

  M1 --> M2 --> M3 --> M4 --> M5
```

#### soraneDocs（`sorane-dev/docs`）
- **2026-11-24**: Linux AppImage CIでのSBOM/CBOM生成、同梱物・文書暗号カバレッジ拡張、配布プラットフォームごとのBOM・SLSA Build差分整理（[#207](https://github.com/sorane-dev/docs/pull/207)、[#208](https://github.com/sorane-dev/docs/pull/208)、[#209](https://github.com/sorane-dev/docs/pull/209)）
- **2026-12-01〜12-03**: ICカード本人確認証跡からのSD-JWT／mdoc VP作成、`COSE_Encrypt0`・OSハードウェア鍵への統一（[#340](https://github.com/sorane-dev/docs/pull/340)、[#419](https://github.com/sorane-dev/docs/pull/419)）
- **2026-12-04**: PDFの分離CMS署名検証と **ML-DSA-87** 対応、証明書・署名資料の読み取り専用閲覧（[#426](https://github.com/sorane-dev/docs/pull/426)、[#447](https://github.com/sorane-dev/docs/pull/447)）
- **2026-12-06**: PQC / Hybrid / Catalyst OID・CT SCT可視化（[#486](https://github.com/sorane-dev/docs/pull/486)）、CBOMのPQC移行リスク分類・HNDL優先度・移行レビュー台帳の版間引き継ぎとUI配線（[#487](https://github.com/sorane-dev/docs/pull/487)、[#504](https://github.com/sorane-dev/docs/pull/504)）、長期署名（CAdES / PDF CMS・RFC 3161 TSA）の危殆化タイムライン（[#488](https://github.com/sorane-dev/docs/pull/488)）、IETF PLANTS [MTC](term-mtc.md)のオフライン解析・サイズ比較（[#489](https://github.com/sorane-dev/docs/pull/489)）、JWK/JWKS・OpenSSHインスペクタ（[#492](https://github.com/sorane-dev/docs/pull/492)）、実物PKIファイルからのCycloneDX 1.6 CBOMドラフト生成と申告CBOM乖離チェック・CLI配線（[#495](https://github.com/sorane-dev/docs/pull/495)、[#505](https://github.com/sorane-dev/docs/pull/505)）、複数ビルド・システム横断のCBOM暗号資産検索（[#496](https://github.com/sorane-dev/docs/pull/496)）
- **2026-12-15**: CBOM移行台帳の版間更新で追跡情報が別資産へ移らないよう修正（[#553](https://github.com/sorane-dev/docs/pull/553)）

#### soraneSend（`sorane-dev/send`、プロトタイプ段階）
- **2026-12-03〜12-04**: Go 1.24独立実装を含む3言語（TS / Rust / Go）相互運用基盤、RustCrypto `ml-kem 0.3` 更新、フルスタック[暗号アジリティ](term-crypto-agility.md)・Fire Drills・Lean 4検証基盤（[#2](https://github.com/sorane-dev/send/pull/2)、[#17](https://github.com/sorane-dev/send/pull/17)、[#27](https://github.com/sorane-dev/send/pull/27)）
- **2026-12-06**: 未知アルゴリズムのfail-closedと `require_pqc_encryption` ポリシー強制（[#70](https://github.com/sorane-dev/send/pull/70)、[#73](https://github.com/sorane-dev/send/pull/73)）、`ML-DSA-65` / `FN-DSA-512` / `SLH-DSA` エージェントDID（[#100](https://github.com/sorane-dev/send/pull/100)）、`X-Wing` KEMの `COSE_Encrypt0` 導入（[#102](https://github.com/sorane-dev/send/pull/102)）、OID4VP JAR・SD-JWT鍵結合の `ML-DSA-65` 対応（[#103](https://github.com/sorane-dev/send/pull/103)）、ワンクリックPQC移行とレディネス監査（[#104](https://github.com/sorane-dev/send/pull/104)）
- **2026-12-07〜12-09**: **CNSA 2.0プロファイル**（`ML-KEM-1024`、`ML-DSA-87`、SHA-384/512）とRust/Relayパリティ（[#123](https://github.com/sorane-dev/send/pull/123)）、CBOM乖離検出・暗号アジリティ強化・Lean 4 17モジュール拡張・Rust Write-Only PQC方針（[#124](https://github.com/sorane-dev/send/pull/124)、[#130](https://github.com/sorane-dev/send/pull/130)、[#132](https://github.com/sorane-dev/send/pull/132)）、米ONCD / NSA / CISA 2026年12月推奨への整合（[#134](https://github.com/sorane-dev/send/pull/134)）
- **2026-12-14〜12-15**: 署名付きmdoc応答検証、暗号化PWA Vault、審査項目からのSD-JWTクレデンシャル発行（[#146](https://github.com/sorane-dev/send/pull/146)、[#147](https://github.com/sorane-dev/send/pull/147)、[#148](https://github.com/sorane-dev/send/pull/148)）
- **2026-12-19**: DS-5x1/DS-5x2適合、ライブ暗号監査、g-BizID組織ガード、doctor CLI、ACVPテストベクター、**RFC 3161 PQCタイムスタンプ**、および `protocol/knowledge-pack.ts` でのSHA-256棚卸し（[#159](https://github.com/sorane-dev/send/pull/159)）

#### soraneSites（`sorane-dev/sites`）
- **2026-12-09**: SSG / Workers / CIのセキュリティ強化とCBOM / PQC readiness基盤（[#26](https://github.com/sorane-dev/sites/pull/26)）
- **2026-12-13**: 配信成果物のSBOM・CBOM生成と署名付き来歴の公開を製品サイトへ実装（[#36](https://github.com/sorane-dev/sites/pull/36)）

#### PQC移行メモ（`sorane-dev/pqc`）
- **2026-12-13**: OpenSSL 3.5.10による `X25519MLKEM768` / `X25519` 実測と技術解説の公開（[#2](https://github.com/sorane-dev/pqc/pull/2)、[TLS実測記事](portal-tls.md)）
- **2026-12-13**: `sbom.json` / `build-sbom.json` / `cbom.json` と **SLSA Build Level 3** 来歴の公開・手元照合手順（[#3](https://github.com/sorane-dev/pqc/pull/3)、[#4](https://github.com/sorane-dev/pqc/pull/4)、[#5](https://github.com/sorane-dev/pqc/pull/5)、[SBOM・CBOM記事](portal-supply-chain.md)）

#### moji（`sorane-dev/moji`：低優先・公開配布系の対比サンプル）
- **構成上の判断（`site/wrangler.jsonc`）**: `moji.sorane.dev`は外部オリジンを持たないCloudflare Workers直接配信（静的アセット＋D1＋Service Binding）で運用しており、エッジ側のTLS 1.3ハイブリッド鍵交換が基盤として有効になります。
- **追加の暗号改修を行わない理由**: 扱うデータが公開の文字・字形・フォント情報であり、機密データや長期秘匿を要する通信（[HNDL](term-hndl.md)リスク）がないため、現時点ではPQC固有の個別改修は不要と判断しています（「やらないことを決めるトリアージ」の実例）。

### 3. まだ完了していないこと（外部待ち・標準待ちの正直な記録）

移行計画で重要なのは「済んだこと」を並べるだけでなく、**まだ終わっていないことと、その理由（自社課題か、標準・外部待ちか）を切り分けて残すこと**です。

| 未完了項目 | 対象プロダクト | 区分 | 現在の扱い・暫定策 | 再開トリガー |
| --- | --- | --- | --- | --- |
| 公開WebのPQC証明書 | PQC移行メモ、soraneSites、moji | 外部・標準待ち | 鍵交換（`X25519MLKEM768`）を先行。証明書はECDSA等を維持 | Cloudflare・主要ブラウザでのMTC / ML-DSA証明書提供 |
| OOXML / ODFのXML文書署名 | soraneDocs | 標準待ち（担い手不在） | 独自URIを採用せず、確定版PDFのCMS署名（ML-DSA-87等）側で先行対応 | W3C / IETFでのXML Security URI担い手確定 |
| PDF PAdESの形式化 | soraneDocs | 標準待ち | 分離CMS署名のML-DSA-87検証は実装済み。標準SubFilter・長期検証規則は追随待ち | PDF Association / ISOの形式化 |
| SD-JWT VC / ISO mdocのPQC化 | soraneDocs、soraneSend | プロファイル・規格待ち | 器はJOSE / COSEへ移行済み。差し替え可能な構成を維持（[標準マップ](standards-map.md)） | HAIP / EUDI次版のPQC採用、ISO/IEC 18013-5改訂 |
| OS・ストア側のコード署名 | soraneDocs | 外部基盤待ち | macOS公証等の現行署名基盤を利用しつつBOM・SLSA整理を先行 | OSベンダーのPQCコード署名対応 |
| 配布フォントの来歴・BOM、およびOpenSSL 3.5+直接実測記録 | moji | 任意拡張（低優先） | 機密データなしのため個別改修は見送り、基盤TLS 1.3を維持 | 配布物の改ざん検証要件や運用上の必要性が生じた時点 |
| 製品サイト来歴のattester統一 | soraneSites | 自社運用課題 | 現行の署名検証を維持しつつ後継attesterの適用を検証予定（[SBOM・CBOM記事](portal-supply-chain.md)） | 製品サイト次回更新時の検証完了 |
| 本番運用監査・既定署名アルゴリズム切替 | soraneSend | 自社課題（プロトタイプ） | 現行既定は `ES256`、`ML-DSA-65/87`・`CNSA 2.0` を選択式で提供 | 相互運用・外部監査・ブラウザWebCrypto対応状況 |

### 4. 自組織の移行計画へ応用するポイント

1. **まず類型で束ねる**: 今回の5プロダクトは「公開Web」「配信基盤」「デスクトップ/業務アプリ・文書」「組織間API/メッセージング」「機密データを持たず基盤TLSで足りる公開配布系」に対応しています。自組織でも近い類型へ当てはめると、何から手を付けるか、そしてどこに手を出さないか決めやすくなります。
2. **「実装した」と「完了した」を証跡で分ける**: 公開PR、OpenSSLの実測出力、CycloneDX CBOM、ACVPテストベクター、SLSA来歴のように、**第三者が後から確認できる証跡**を完了条件に置きます。
3. **未完了を隠さずに別表へ逃がす**: 標準待ち・外部ベンダー待ちの領域を無理に完了扱いにせず、暫定策と再開トリガーを分けて管理することで、計画の見直しが回ります。
4. **「やらない範囲」も明文化する**: `moji`のように公開データのみで基盤TLSが効いているシステムは「低優先・当面改修不要」と台帳に書いておくことで、高リスクな領域や更改案件へ工数を集中できます。
