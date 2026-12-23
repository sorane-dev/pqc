---
type: article
title: "PQC移行計画の雛形と記入例：PQC移行メモと空音プロダクト5件の履歴から"
description: "そのままコピーして使えるPQC移行計画の雛形と、soraneMark（ガントチャート・RACI・判定表・ADR・棒グラフ・CBOMプレビュー）で構造化した5プロダクト分の本格的な移行計画記入例をまとめます。"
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

[移行ガイド](migration-guide.md)で整理した「Step 0：原課向け簡易チェックシート・難易度トリアージ」と「3層棚卸し・待つ領域 vs 乗り換える領域」を、**そのまま現場で回せる1本の計画書**へ落とし込む記事です。まず[移行ガイドの原課向け簡易チェックシート](migration-guide.md)でベンダーへ依頼する前にシステムごとの重要度・モスカの不等式（`X + Y > Z`）・移行困難性（HSM／配布トークン／XML等）を棚卸しし、その結果を**Part 1**の汎用雛形（スクロール対応のコピーボックス）へ転記・投入して使います。**Part 2**では空音プロダクト5件（`PQC移行メモ`・`soraneSites`・`soraneDocs`・`soraneSend`〔プロトタイプ〕・`moji`〔低優先対比〕）の公開PR・構成履歴から作成した本格的な記入例を掲載します。

調査時点は2026年12月20日（日本時間）です。`soraneSend`は公式README上でworking prototype（本番運用前の試作・評価段階）と位置づけられており、完了実績はプロトタイプ実装としての証跡です。

## Part 1：そのまま使えるPQC移行計画の雛形

実際の組織で使うPQC移行計画書は、次の6章構成にしておくと経営層・開発・情シス・調達の間で話が噛み合います。

| 章 | 書く内容 | 押さえておくポイント |
| --- | --- | --- |
| 1. 体制と役割分担（RACI） | 計画ID、参照基準、目標期限、責任者、見直し周期、RACI表 | 期限の根拠が「法令・契約」か「方針・推奨」かを明記する |
| 2. トリアージ台帳 | 4レーンの判定ルール、システム一覧、重要度/難易度、Mosca（`X + Y`）、更改予定、対向調整要否 | 期限前に廃止・更改が来るものは個別改修から外し、RFP要件へ寄せる |
| 3. WBS（層別計画と証跡） | ガントチャート、タスクID、移行前→目標方式、担当、完了証跡 | 完了条件を「コード実装」ではなく「実測ログ・CI・テストベクター・CBOM」で書く |
| 4. 設計判断（ADR） | 方式優先順位の根拠、XML系の乗り換え判断 | 「なぜ今はやらないか／なぜ別規格へ移るか」を残すと後任や監査で説明しやすい |
| 5. リスク・未完了課題台帳 | 外部・標準待ち課題、暫定緩和策、再開トリガー、見直し時期 | 完了しないものを無理に完了扱いにせず、別表で定期監視する |
| 6. 計画の切替基準 | 通常移行／加速移行／緊急対応（break glass）の条件 | 更改遅延や暗号研究の重大進展時にすぐ動けるトリガーを先に決める |

自組織のWikiやリポジトリへ貼り付けて埋めるためのテンプレート本体です。下の「雛形をコピー」ボタンで全文をコピーできます。

```prompt title="PQC移行計画の雛形（Markdown）"
# PQC移行計画（<組織名 / 対象範囲>）

- 計画ID：<例：ORG-PQC-PLAN-2026>
- 最終更新日：YYYY-MM-DD（版数：1.0）
- 責任者 / 承認者：<氏名・役割>
- 参照する標準・ガイドライン：<例：CRYPTREC、NIST FIPS 203/204/205・IR 8547、英国NCSC、EU/各国ロードマップ>
- 目標期限：
  - 高リスク / 長期秘匿システム：YYYY年（法的義務 / 契約要件 / 組織目標の別を明記）
  - 全システム・製品：YYYY年
- 見直し周期：<例：四半期ごと、または主要標準・研究動向・更改計画の更新時>

## 1. 体制と役割分担（RACI）

| 業務項目 | 統括・セキュリティ | 基盤・CI/CD | アプリ開発 | 調達・法務 | 監査・検証 |
| --- | --- | --- | --- | --- | --- |
| 対象一覧・トリアージ確定 | A | C | C | C | I |
| TLS / SSH / ネットワーク設定・実測 | C | R | I | I | A |
| SBOM / CBOM生成・台帳更新 | A | R | R | C | I |
| ベンダー照会・更改RFP要件反映 | C | I | C | R | I |
| 完了証跡レビュー・外部報告 | R | C | C | I | A |

## 2. トリアージ台帳（4レーン分類・原課チェックシート連動）

| システム名 | 類型 | 廃止・更改予定 | レーン（①〜④） | 重要度 / 難易度（HSM・トークン・XML等） | Mosca (X+Y) / HNDL | 対向調整 | 現行 → 目標 | 状態 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <例：電子申請> | 申請Web / PKI | 継続運用 | ③ 個別改修の本丸 | 重要：高 / 難：高（HSM・ICカード・XML） | 10+4=14年 > Z | 対向要 | RSA/ECDSA・XML → PQC/JOSE | Most Valuable CBOM対象 |
| <例：公開Web> | 静的サイト / API | 継続運用 | ③ 低優先〜基盤対応 | 重要：低 / 難：低 | 0+0.5=0.5年 <= Z | 自社完結 | X25519 → X25519MLKEM768 | 進行中 |
| <例：基幹DB> | 業務システム | 2028年更改 | ② 更改RFPへ組込 | 重要：高 / 難：中（対向調整） | 10+3=13年 > Z | ベンダー要 | RSA/ECDSA → PQC対応 | RFP作成中 |
| <例：旧SSO> | 認証（SAML） | 2029年更改 | ② 更改時にOIDC化 | 重要：中 / 難：高（SAML・SSH） | 5+3=8年 > Z | SaaS調整要 | SAML 2.0 → OIDC/JOSE（SSH鍵はP-384先行） | 選定中 |
| <例：旧ファイル基盤> | レガシー | 2027年廃止 | ① 対象外（例外確認） | 重要：低 / 難：中（長期保管あり） | 保管データのみ確認 | 自社完結 | —（保管データのみ確認） | 確認中 |

※レーン：①期限前に廃止予定（対象外）／②期限前にリプレース予定（RFP・設計へ組込）／③期限までにリプレースが来ない（詳細CBOM・個別改修の本丸）／④更改未定・EOSL超過のレガシー（暫定措置＋撤去前倒し）
※「重要度」は重要な情報システム該当性等、「難易度」はHSM/KMS・配布トークン/ICカード・XML/SAML/OOXML・ODF署名・対向連携・EOSL有無で判定。`X`＝情報秘匿年数、`Y`＝移行所要年数、`Z`＝目標期限までの残り年数。

## 3. WBS（層別アクション計画と完了証跡）

| タスクID | 対象 | レイヤー | 作業内容（現行 → 目標） | 完了条件（検証可能な証跡） | 目標時期 | 担当 | 状態 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| NET-01 | 公開Web・API | 通信（TLS） | TLS 1.3有効化、X25519MLKEM768、オリジン間確認、P-256 CA影響確認 | OpenSSL 3.5+ 実測ログ・CDNログ・証明書チェーン | YYYY-MM | <担当> | 未着手 |
| NET-02 | SSH利用システム | 通信・認証（SSH） | 認証鍵（ホスト・ユーザー）のP-384移行、PQハイブリッド鍵交換（mlkem768x25519-sha256）確認 | 鍵種別棚卸し表・接続検証ログ・生成ジョブ設定差分 | YYYY-MM | <担当> | 未着手 |
| INV-01 | 全③・②（優先順） | 棚卸し | Most Valuable CBOM対象から静的スキャン＋実測観測＋ベンダー回答を統合 | CycloneDX JSON、乖離チェック、更新台帳 | YYYY-MM | <担当> | 未着手 |
| PKI-01 | 公開/内部PKI | 証明書・HSM | ACME自動更新・短命化、HSM/KMS・配布トークン更新計画 | 更新自動化テスト・更改計画書 | YYYY-MM | <担当> | 未着手 |
| APP-01 | 対象アプリ | 署名・暗号 | 独自XML URI不使用、PDF/CMS・JOSE・COSE移行 | CI検証ログ・テストベクター | YYYY-MM | <担当> | 未着手 |

## 4. 主要な設計判断（ADR抜粋）

- ADR-01（鍵交換・P-384先行）：HNDLリスク対策として、証明書認証よりTLS 1.3ハイブリッド鍵交換を先行する。あわせてSSH認証鍵等の256ビット楕円曲線は、PQC認証鍵へ至るつなぎ策として速やかにP-384へ移行する。
- ADR-02（標準待ちの扱い）：XML署名など担い手不在の領域は独自拡張を避け、更改時にOIDC/JOSE・CBOR/COSE・PDF/CMSへ寄せる。

## 5. リスク・未完了課題・例外管理台帳

| 課題ID | 対象 | 区分 | リスク・影響 | 暫定緩和策 | 再開トリガー | 見直し時期 |
| --- | --- | --- | --- | --- | --- | --- |
| R-01 | 公開Web証明書 | 外部・標準待ち | 認証は古典暗号のまま残る | 鍵交換先行＋ACME自動化 | MTC承認・CA提供開始 | 四半期 |
| R-02 | XML署名/暗号化 | 標準待ち（担い手不在） | 独自URIは相互運用破壊、XML EncはHNDL残存 | TLS 1.3 PQC保護＋更改時乗り換え | W3C/IETF担当WG割当 | 四半期 |

## 6. 計画の切替基準（通常 / 加速 / 緊急）

- 通常移行：上記WBSと四半期レビューで進行する。
- 加速移行：②（更改前提）が6か月以上遅延した場合、または規制・ブラウザ要件・暗号研究の重大更新があった場合に③へ戻し前倒しする。
- 緊急対応（break glass）：利用中方式の実用的危殆化が公表された場合に、24時間以内で影響特定・外部境界遮断・暫定保護へ切り替える連絡網を別紙で維持する。
```

AIを使って自組織向けの初稿を起案したい場合は、以下のプロンプトと[移行ガイドの原課向け簡易チェックシート（MarkdownまたはCSV）](migration-guide.md)を一緒に渡せます。

```prompt title="自組織のPQC移行計画を雛形から起案する"
以下の原課向け簡易チェックシート（システム一覧・重要な情報システム該当性・TLS 1.3/SSH予定・秘匿期間X・移行期間Y・目標残年数Z・困難性要因）をもとに、PQC移行計画の初稿を作成してください。

作成時の条件:
1. 重要な情報システムの該当性、モスカの不等式（X + Y > Z）、移行困難性（HSM/KMS・配布トークン/ICカード・XML/SAML/OOXML・ODF署名・対向連携・EOSL等）から緊急度・難易度を判定し、4レーン（①期限前に廃止、②期限前にリプレース、③期限までにリプレースが来ない、④更改未定・EOSL超過のレガシー）に振り分けて理由を1行で書くこと
2. WebサイトのTLS 1.3移行・実測およびSSH鍵のP-384移行・PQハイブリッド鍵交換確認は、レーンに関わらず即効タスク（NET-01 / NET-02）として優先抽出すること
3. Most Valuable CBOMの整備対象と「不明」項目のベンダー照会リストを切り出すこと
4. 各アクションのWBSにタスクIDを振り、「完了条件」をコード実装ではなく実測ログ・CI・テストベクター・CBOM等の検証可能な証跡で書くこと
5. 標準化・ベンダー追随待ちの領域は「完了」に入れず、リスク・暫定策・再開トリガーを別表に切り出すこと
6. 入力にない情報（保持期間、更改時期、暗号方式など）は推測せず「未確認」と明記すること

[ここに原課向け簡易チェックシート（Markdownまたは集計CSV）を貼り付ける]
```

## Part 2：記入例 — 空音プロダクト5件のPQC移行計画書

ここからは、Part 1の雛形を**実際の計画書粒度**まで書き込んだ記入例です。公開リポジトリの履歴で完了日・PR番号・設定ファイルを直接検証できる5つのプロダクトを対象に、役割分担・判定基準・ガントチャート・WBS・設計判断（ADR）・CBOM抜粋・リスク台帳までを一気通貫で示します。

### 1. 文書管理情報・対象範囲とガバナンス

| 項目 | 内容 |
| --- | --- |
| 計画ID / 版数 | `SORANE-PQC-PLAN-2026`（2026-12-20 版） |
| 対象プロダクト | [PQC移行メモ](https://github.com/sorane-dev/pqc)（`pqc`）、[soraneSites](https://github.com/sorane-dev/sites)（`sites`）、[soraneDocs](https://github.com/sorane-dev/docs)（`docs`）、[soraneSend](https://github.com/sorane-dev/send)（`send`：プロトタイプ）、[moji](https://github.com/sorane-dev/moji)（`moji`：低優先・対比サンプル） |
| 参照基準 | NIST FIPS 203/204/205・IR 8547、IETF RFC 9881/9882/9964/10024/10073、CRYPTREC暗号リスト、英国NCSC移行日程、米ONCD/NSA/CISA 2026年12月推奨、OWASP CycloneDX 1.6/1.7、SLSA Build Level 3 |
| 目標期限（目安） | 高リスク・先行実証領域は2026〜2027年に自組織側対応を完了。外部・標準待ち領域は2027年〜2030年を目安に四半期ごとに再評価（法的義務ではなく公開プロダクトとしての自主目標） |
| 証跡ポリシー | 完了判定は「PRマージ」「OpenSSL実測出力」「CycloneDX CBOM」「ACVPテストベクター」「SLSA来歴」のいずれか第三者が再確認できる証跡に基づく |

```raci title="PQC移行の役割分担（RACI）"
tasks:
  - task: 対象一覧・トリアージ確定（低優先の線引き含む）
    Security: A
    Platform: C
    AppDev: C
    OSS_Legal: I
    Audit: I
  - task: TLS 1.3鍵交換の有効化・OpenSSL実測
    Security: C
    Platform: R
    AppDev: I
    OSS_Legal: I
    Audit: A
  - task: CIでのSBOM/CBOM生成・SLSA来歴署名
    Security: C
    Platform: R
    AppDev: R
    OSS_Legal: I
    Audit: A
  - task: PQC暗号実装（ML-DSA / ML-KEM / COSE / PDF）
    Security: C
    Platform: C
    AppDev: R
    OSS_Legal: C
    Audit: A
  - task: 外部・標準待ち（MTC / PAdES / HAIP / XML）追跡
    Security: A
    Platform: C
    AppDev: C
    OSS_Legal: C
    Audit: I
```

※ **R**＝実行責任、**A**＝最終説明責任、**C**＝協議・助言、**I**＝共有。小規模チームでは同一人物が複数役割を兼務しますが、「誰が最終確認（A）するか」を分けておくと漏れにくくなります。

### 2. トリアージ判定基準とポートフォリオ棚卸し

```decision-table title="対象システムのトリアージ判定ルール"
inputs:
  - 期限前の廃止予定
  - 期限前の更改予定
  - 保守継続・改修可否
  - HNDL / 公開データ区分
outputs:
  - 採用レーン
  - 初期アクション
rules:
  - when: ["あり", "-", "-", "長期保管あり"]
    then: ["① 対象外（例外確認）", "システム改修せず保管データのみ別途暗号評価"]
  - when: ["あり", "-", "-", "なし"]
    then: ["① 対象外", "廃止予定日までの監視のみ"]
  - when: ["なし", "あり", "-", "-"]
    then: ["② 更改RFPへ組込", "次期要件にPQC・暗号アジリティ・CBOM提出を明記"]
  - when: ["なし", "なし", "可", "公開データのみ"]
    then: ["③ 低優先（基盤対応）", "基盤TLS 1.3を確認し個別改修は見送り"]
  - when: ["なし", "なし", "可", "機密・長期署名あり"]
    then: ["③ 個別改修の本丸", "詳細CBOM・実測・段階的PQC移行を実施"]
  - when: ["なし", "なし", "不可（EOSL等）", "-"]
    then: ["④ 暫定措置＋撤去前倒し", "公開制限・分離・VPN/Tunnel保護し刷新を計画"]
```

この判定ルールを空音プロダクト5件へ当てはめた棚卸し台帳は次の通りです。

| プロダクト | レーン | HNDL / 秘匿期間 | 現行暗号 → 目標暗号 | 対向調整 | 現在の状態 | 主な証跡 |
| --- | --- | --- | --- | --- | --- | --- |
| **PQC移行メモ**（`pqc`） | ③ 本丸（Web公開） | 低〜中（公開記事） | 鍵交換：`X25519MLKEM768`／証明書：ECDSA → MTC/ML-DSA | ブラウザ・CDN | 鍵交換・CBOM・SLSA完了／証明書待ち | [TLS実測](portal-tls.md)、[CBOM記事](portal-supply-chain.md) |
| **soraneSites**（`sites`） | ③ 本丸（生成基盤） | 低〜中（配信完全性） | SHA-256来歴＋静的配信／証明書：ECDSA → MTC/ML-DSA | CDN・利用サイト | 生成基盤・製品サイト公開完了／attester統一・証明書待ち | [#26](https://github.com/sorane-dev/sites/pull/26)、[#36](https://github.com/sorane-dev/sites/pull/36) |
| **soraneDocs**（`docs`） | ③ 本丸（文書・PKI・VC） | 高（長期署名・証跡） | PDF CMS：ML-DSA-87対応済み／OOXML・ODF：XML署名（担い手不在）／VC：SD-JWT・mdoc | 検証ツール・OS・規格 | アプリ内機能とCI BOM実装済み／4領域が標準・外部待ち | [#207](https://github.com/sorane-dev/docs/pull/207)〜[#553](https://github.com/sorane-dev/docs/pull/553) |
| **soraneSend**（`send`、試作） | ③ 本丸（組織間配信） | 高（配送電文・Vault） | `X-Wing` / `ML-KEM-1024`、`ML-DSA-65/87`・CNSA 2.0（既定署名は`ES256`） | 対向ウォレット・中継 | プロトタイプ先行実装済み／本番監査・既定切替・対向待ち | [#2](https://github.com/sorane-dev/send/pull/2)〜[#159](https://github.com/sorane-dev/send/pull/159) |
| **moji**（`moji`） | ③ 低優先（公開配布） | なし（公開字形・フォント） | エッジTLS 1.3（Workers直接配信）／証明書：外部待ち | なし（基盤依存） | 基盤TLS対応確認済み・個別改修なし（任意拡張あり） | `site/wrangler.jsonc` |

下の棒グラフは、後述するプロダクト別WBS（計29項目）を「完了済み」「外部・標準待ち」「自社継続・任意」で集計した内訳です。

```chart alt="空音プロダクト5件のWBS項目内訳の棒グラフ。PQC移行メモは完了2・外部待ち1・継続1、soraneSitesは完了2・外部待ち1・継続1、soraneDocsは完了6・外部待ち4・継続0、soraneSendは完了5・外部待ち2・継続1、mojiは完了1・外部待ち1・継続1。"
type: bar
title: 空音プロダクト5件のWBS項目内訳（計29項目）
categories: [PQC移行メモ, soraneSites, soraneDocs, soraneSend, moji]
series:
  - 完了済み: [2, 2, 6, 5, 1]
  - 外部・標準待ち: [1, 1, 4, 2, 1]
  - 自社継続・任意: [1, 1, 0, 1, 1]
```

### 3. 移行スケジュール（ガントチャート）

短期の完了実績（約1か月）と中長期の監視・移行ロードマップ（数年単位）を1枚に詰め込むと実績バーが潰れて読めなくなるため、実務の計画書では**「実績」と「中長期計画」の2枚**に分けて管理します。

#### ① 完了実績ガントチャート（2026年11月24日〜12月19日）

```mermaid alt="空音プロダクト5件のPQC移行完了実績ガントチャート。2026年11月24日から12月19日にかけて、soraneDocs、soraneSend、soraneSites、PQC移行メモ、mojiの完了済みタスクが時系列に並んでいる。"
gantt
  title PQC移行 完了実績（2026年11月〜12月）
  dateFormat YYYY-MM-DD
  axisFormat %m/%d
  section soraneDocs
  D-01 CI SBOM/CBOM・SLSA整理 :done, d1, 2026-11-24, 2026-11-25
  D-02 SD-JWT/mdoc・COSE_Encrypt0 :done, d2, 2026-12-01, 2026-12-03
  D-03 PDF分離CMS・ML-DSA-87 :done, d3, 2026-12-04, 2026-12-05
  D-04〜06 OID・MTC・CBOM台帳・突合 :done, d4, 2026-12-06, 2026-12-07
  D-05 台帳版間更新の修正 :done, d5, 2026-12-15, 2026-12-16
  section soraneSend
  SN-01 3言語・暗号アジリティ基盤 :done, s1, 2026-12-03, 2026-12-04
  SN-02 X-Wing・ML-DSA-65・強制方針 :done, s2, 2026-12-06, 2026-12-07
  SN-03 CNSA 2.0・CBOM乖離・ONCD整合 :done, s3, 2026-12-07, 2026-12-09
  SN-04 mdoc検証・PWA Vault・SD-JWT :done, s4, 2026-12-14, 2026-12-15
  SN-05 DS-5x1・ACVP・RFC3161 PQC :done, s5, 2026-12-19, 2026-12-20
  section soraneSites
  ST-01 SSG/CI強化・CBOM準備 :done, st1, 2026-12-09, 2026-12-10
  ST-02 製品サイトBOM・SLSA公開 :done, st2, 2026-12-13, 2026-12-14
  section PQC移行メモ
  P-01 TLS 1.3実測公開 :done, p1, 2026-12-13, 2026-12-14
  P-02 SBOM/CBOM・SLSA L3公開 :done, p2, 2026-12-13, 2026-12-14
  section moji
  M-01 Workers直接配信TLS確認 :done, m1, 2026-12-12, 2026-12-13
```

#### ② 中長期ロードマップ・監視ガントチャート（2027年〜2030年）

```mermaid alt="2027年から2030年にかけた中長期PQC移行ロードマップのガントチャート。自社継続課題、外部・標準待ちの監視期間、各国ガイドラインの高リスク移行期限（2030年末）を並べている。"
gantt
  title 中長期ロードマップ・外部待ち監視（2027年〜2030年）
  dateFormat YYYY-MM-DD
  axisFormat %Y/%m
  section 自社継続・任意
  ST-04 製品サイトattester統一検証 :active, c1, 2027-01-01, 2027-03-31
  P-04 ブラウザ既定・HTTP/3再測定 :active, c2, 2027-01-01, 2027-06-30
  SN-08 本番監査・既定署名切替判断 :active, c3, 2027-01-01, 2027-12-31
  M-03 moji実測・配布物来歴（任意） :c4, 2027-04-01, 2027-09-30
  section 外部・標準待ち監視
  公開Web証明書（MTC / ML-DSA） :active, w1, 2027-01-01, 2028-06-30
  PDF PAdES形式化・TSA対応 :active, w2, 2027-01-01, 2028-12-31
  SD-JWT VC(HAIP) / ISO mdoc改訂 :active, w3, 2027-01-01, 2029-06-30
  OOXML/ODF XML署名（担い手監視） :crit, w4, 2027-01-01, 2030-12-31
  section 参考：各国目標節目
  英NCSC棚卸し・計画目安 :milestone, g1, 2028-01-01, 2028-01-01
  米EU等の高リスク移行期限目安 :milestone, g2, 2030-12-31, 2030-12-31
```

### 4. プロダクト別WBS（詳細作業項目・完了証跡）

#### PQC移行メモ（`sorane-dev/pqc`：4項目）

| タスクID | レイヤー | 作業内容（現行 → 目標） | 完了日 / 目標時期 | 状態 | 証跡・検証方法 |
| --- | --- | --- | --- | --- | --- |
| `P-01` | 通信 | TLS 1.3 `X25519MLKEM768` / `X25519` 実測記録と再現手順公開 | 2026-12-13 | 完了 | [#2](https://github.com/sorane-dev/pqc/pull/2)、[TLS実測記事](portal-tls.md) |
| `P-02` | 棚卸し・来歴 | `sbom.json` / `build-sbom.json` / `cbom.json`・SLSA Build Level 3来歴公開と手元照合手順 | 2026-12-13 | 完了 | [#3](https://github.com/sorane-dev/pqc/pull/3)、[#4](https://github.com/sorane-dev/pqc/pull/4)、[#5](https://github.com/sorane-dev/pqc/pull/5)、[CBOM記事](portal-supply-chain.md) |
| `P-03` | 証明書 | 公開Web証明書（ECDSA P-256 → MTC / ML-DSA） | 2027年以降 | 外部待ち | Cloudflare提供条件・ブラウザ信頼チェーン確認 |
| `P-04` | 運用・計測 | 主要ブラウザ既定動作とHTTP/3での鍵交換再測定 | 2027年上期 | 継続 | 証明書更新・設定変更時の再実測ログ |

#### soraneSites（`sorane-dev/sites`：4項目）

| タスクID | レイヤー | 作業内容（現行 → 目標） | 完了日 / 目標時期 | 状態 | 証跡・検証方法 |
| --- | --- | --- | --- | --- | --- |
| `ST-01` | CI・準備 | SSG / Workers / CIのセキュリティ強化とCBOM / PQC readiness基盤 | 2026-12-09 | 完了 | [#26](https://github.com/sorane-dev/sites/pull/26) |
| `ST-02` | 棚卸し・来歴 | 製品サイト（`sorane.dev`）でのSBOM・CBOM・SLSA来歴公開 | 2026-12-13 | 完了 | [#36](https://github.com/sorane-dev/sites/pull/36) |
| `ST-03` | 証明書 | 公開Web証明書（ECDSA → MTC / ML-DSA） | 2027年以降 | 外部待ち | Cloudflare・ブラウザ対応確認 |
| `ST-04` | 来歴運用 | 製品サイトの来歴生成を `pqc` と同じ後継attesterへ統一検証 | 2027年Q1 | 継続 | CI検証ログ・`slsa-verifier` 照合結果 |

#### soraneDocs（`sorane-dev/docs`：10項目）

| タスクID | レイヤー | 作業内容（現行 → 目標） | 完了日 / 目標時期 | 状態 | 証跡・検証方法 |
| --- | --- | --- | --- | --- | --- |
| `D-01` | 棚卸し・CI | AppImage CIでのSBOM/CBOM生成、同梱物・文書暗号カバレッジ拡張、SLSA差分整理 | 2026-11-24 | 完了 | [#207](https://github.com/sorane-dev/docs/pull/207)、[#208](https://github.com/sorane-dev/docs/pull/208)、[#209](https://github.com/sorane-dev/docs/pull/209) |
| `D-02` | VC・鍵保護 | ICカード証跡のSD-JWT／mdoc VP作成、`COSE_Encrypt0`・OSハードウェア鍵統一 | 2026-12-01〜03 | 完了 | [#340](https://github.com/sorane-dev/docs/pull/340)、[#419](https://github.com/sorane-dev/docs/pull/419) |
| `D-03` | 文書署名 | PDF分離CMS署名検証と **ML-DSA-87** 対応、証明書・署名資料の読取専用閲覧 | 2026-12-04 | 完了 | [#426](https://github.com/sorane-dev/docs/pull/426)、[#447](https://github.com/sorane-dev/docs/pull/447) |
| `D-04` | PKI可視化 | PQC / Hybrid / Catalyst OID・CT SCT可視化、MTC解析、長期署名危殆化タイムライン | 2026-12-06 | 完了 | [#486](https://github.com/sorane-dev/docs/pull/486)、[#488](https://github.com/sorane-dev/docs/pull/488)、[#489](https://github.com/sorane-dev/docs/pull/489) |
| `D-05` | CBOM台帳 | PQCリスク分類・HNDL優先度・移行台帳の版間引き継ぎ、UI配線、資産混同修正 | 2026-12-06〜15 | 完了 | [#487](https://github.com/sorane-dev/docs/pull/487)、[#504](https://github.com/sorane-dev/docs/pull/504)、[#553](https://github.com/sorane-dev/docs/pull/553) |
| `D-06` | 突合・検索 | JWK/OpenSSHインスペクタ、実物PKIからのCBOMドラフト生成・乖離チェック、横断検索 | 2026-12-06 | 完了 | [#492](https://github.com/sorane-dev/docs/pull/492)、[#495](https://github.com/sorane-dev/docs/pull/495)、[#496](https://github.com/sorane-dev/docs/pull/496)、[#505](https://github.com/sorane-dev/docs/pull/505) |
| `D-07` | XML署名 | OOXML / ODFのXML文書署名（独自URIは不使用、確定版PDF署名側で先行対応） | 未定（監視継続） | 標準待ち | W3C #484 / IETF担い手割当 |
| `D-08` | PDF標準 | PDF PAdESの標準SubFilter・長期検証規則・RFC 3161 TSAのPQC化 | 2027〜2028年 | 標準待ち | PDF Association / ISO形式化 |
| `D-09` | VCプロファイル | SD-JWT VC（HAIP ES256固定）/ ISO mdoc PQC暗号スイート追加 | 2027〜2029年 | 標準待ち | HAIP / EUDI次版・ISO/IEC 18013-5改訂 |
| `D-10` | 配布署名 | OS・ストア側のコード署名（現行macOS公証等） | 未定（監視継続） | 外部待ち | OSベンダーのPQCコード署名提供 |

#### soraneSend（`sorane-dev/send`、プロトタイプ段階：8項目）

| タスクID | レイヤー | 作業内容（現行 → 目標） | 完了日 / 目標時期 | 状態 | 証跡・検証方法 |
| --- | --- | --- | --- | --- | --- |
| `SN-01` | 基盤・アジリティ | 3言語（TS/Rust/Go）相互運用、`ml-kem 0.3` 更新、暗号アジリティ・Fire Drills・Lean 4 | 2026-12-03〜04 | 完了 | [#2](https://github.com/sorane-dev/send/pull/2)、[#17](https://github.com/sorane-dev/send/pull/17)、[#27](https://github.com/sorane-dev/send/pull/27) |
| `SN-02` | PQC実装・強制 | 未知方式fail-closed、`require_pqc_encryption`、`X-Wing` COSE、`ML-DSA-65`/`FN-DSA-512`/`SLH-DSA` DID、JAR/SD-JWT、移行監査 | 2026-12-06 | 完了 | [#70](https://github.com/sorane-dev/send/pull/70)、[#73](https://github.com/sorane-dev/send/pull/73)、[#100](https://github.com/sorane-dev/send/pull/100)、[#102](https://github.com/sorane-dev/send/pull/102)、[#103](https://github.com/sorane-dev/send/pull/103)、[#104](https://github.com/sorane-dev/send/pull/104) |
| `SN-03` | 高水準・整合 | CNSA 2.0（`ML-KEM-1024`, `ML-DSA-87`）、CBOM乖離検出、Lean 4 17モジュール、ONCD/NSA/CISA 12月推奨整合 | 2026-12-07〜09 | 完了 | [#123](https://github.com/sorane-dev/send/pull/123)、[#124](https://github.com/sorane-dev/send/pull/124)、[#130](https://github.com/sorane-dev/send/pull/130)、[#132](https://github.com/sorane-dev/send/pull/132)、[#134](https://github.com/sorane-dev/send/pull/134) |
| `SN-04` | VC・Vault | 署名付きmdoc応答検証、暗号化PWA Vault、審査項目からのSD-JWT発行 | 2026-12-14〜15 | 完了 | [#146](https://github.com/sorane-dev/send/pull/146)、[#147](https://github.com/sorane-dev/send/pull/147)、[#148](https://github.com/sorane-dev/send/pull/148) |
| `SN-05` | 適合・TSA | DS-5x1/5x2適合、ライブ暗号監査、g-BizID組織ガード、doctor CLI、ACVPベクター、RFC 3161 PQCタイムスタンプ | 2026-12-19 | 完了 | [#159](https://github.com/sorane-dev/send/pull/159) |
| `SN-06` | 対向VC | 対向ウォレット（HAIP / ISO mdoc）のPQCプロファイル追随 | 2027〜2029年 | 標準待ち | 相互運用テスト・プロファイル改訂確認 |
| `SN-07` | ブラウザAPI | WebCryptoのPQC標準トラック化（現行はWICG提案段階） | 未定（監視継続） | 標準待ち | W3C WebCrypto進捗確認 |
| `SN-08` | 本番化 | プロトタイプからの本番運用監査、既定署名の切替判断（`ES256` → PQC） | 2027年 | 継続 | 外部監査・相互運用検証記録 |

#### moji（`sorane-dev/moji`、低優先・対比サンプル：3項目）

| タスクID | レイヤー | 作業内容（現行 → 目標） | 完了日 / 目標時期 | 状態 | 証跡・検証方法 |
| --- | --- | --- | --- | --- | --- |
| `M-01` | 通信・トリアージ | 外部オリジンなしのCloudflare Workers直接配信（エッジTLS 1.3）確認と「個別改修不要」判断 | 2026-12-12 | 完了 | `site/wrangler.jsonc`（機密・HNDLなし確認） |
| `M-02` | 証明書 | 公開Web証明書（ECDSA → MTC / ML-DSA） | 2027年以降 | 外部待ち | Cloudflare・ブラウザ対応確認 |
| `M-03` | 任意拡張 | 配布フォントの来歴・BOM付与と `moji.sorane.dev` のOpenSSL 3.5+直接実測 | 任意（必要時） | 任意・低優先 | 改ざん検証要件発生時に着手 |

### 5. 主要な設計判断（ADR）とCBOM証跡サンプル

移行計画書には「何をやるか」だけでなく、**「なぜこの順序・方式を選んだか」**を残しておくと、後からの方針転換や監査説明がぶれません。

```adr
id: ADR-PQC-01
title: 公開Webの証明書認証より、通信の鍵交換（ML-KEMハイブリッド）を先行する
status: Accepted
context: 今傍受して将来復号する攻撃（HNDL）への対策が急務である一方、公開Web向けのPQC証明書（MTC / ML-DSA）はブラウザの信頼チェーンとCA提供が段階展開の途中にある。
decision: PQC移行メモ・soraneSites・mojiではTLS 1.3ハイブリッド鍵交換（X25519MLKEM768）を基盤で先行させ、soraneSendではX-Wing / ML-KEM-1024をCOSE封筒へ先行適用する。証明書はECDSAを維持しつつ更新自動化と監視を継続する。
consequences: 現行クライアントとの互換性を保ったままHNDLリスクを下げられる。認証面の完全耐量子化は2027年以降のMTC / ML-DSA展開待ちとなるため、リスク台帳へ切り出して追跡する。
```

```adr
id: ADR-PQC-02
title: 担い手不在のXML署名（OOXML/ODF・SAML）を待たず、PDF/CMS・OIDC/JOSE・CBOR/COSEへ寄せる
status: Accepted
context: W3C XML Security WGは解散済みでPQCアルゴリズムURI登録の担い手が不在であり、独自URIを採用すると相互運用性が壊れる。
decision: soraneDocs・soraneSendでは独自XML URIを採用せず、文書署名は確定版PDFの分離CMS署名（ML-DSA-87対応）を先行し、本人確認・電文はJOSE（SD-JWT）およびCBOR/COSE（mdoc・COSE_Encrypt0）へ寄せる。
consequences: 既にRFC 9882 / RFC 9964で標準化済みの器の上でPQC実装・検証を進められる。一方でOOXML/ODF本体への直接XML署名やHAIP/mdocプロファイル側のPQC必須化は別管理とする。
```

以下は、空音プロダクト群の代表的な暗号資産（完了済み・外部待ち混在）を1つの **CycloneDX 1.6 CBOM** として表した構造化プレビューです。展開すると個別のアルゴリズムや状態を確認でき、`Original JSON` から元のJSONも閲覧できます。

```cyclonedx preview view=crypto source=full title="空音プロダクト群の代表的な暗号資産（CBOM抜粋・記入例）"
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.6",
  "version": 1,
  "metadata": {
    "component": { "type": "application", "name": "sorane-dev PQCポートフォリオ（記入例）" }
  },
  "components": [
    {
      "type": "cryptographic-asset",
      "name": "TLS 1.3 Key Exchange for pqc.sorane.dev",
      "cryptoProperties": {
        "assetType": "protocol",
        "protocolProperties": { "type": "tls", "version": "1.3" }
      },
      "properties": [
        { "name": "product", "value": "PQC移行メモ (sorane-dev/pqc)" },
        { "name": "group", "value": "X25519MLKEM768" },
        { "name": "status", "value": "完了（2026-12-13実測）" }
      ]
    },
    {
      "type": "cryptographic-asset",
      "name": "Public Web Certificate for pqc.sorane.dev",
      "cryptoProperties": {
        "assetType": "algorithm",
        "algorithmProperties": { "primitive": "signature", "parameterSetIdentifier": "secp256r1" }
      },
      "properties": [
        { "name": "product", "value": "PQC移行メモ / soraneSites / moji" },
        { "name": "signature", "value": "ecdsa_secp256r1_sha256" },
        { "name": "status", "value": "外部・標準待ち（MTC / ML-DSA提供待ち）" }
      ]
    },
    {
      "type": "cryptographic-asset",
      "name": "Detached PDF CMS Signature Verification",
      "cryptoProperties": {
        "assetType": "algorithm",
        "algorithmProperties": { "primitive": "signature", "parameterSetIdentifier": "ML-DSA-87" }
      },
      "properties": [
        { "name": "product", "value": "soraneDocs (sorane-dev/docs)" },
        { "name": "evidence", "value": "PR #426 (2026-12-04)" },
        { "name": "status", "value": "実装済み（PAdES標準形式化は待ち）" }
      ]
    },
    {
      "type": "cryptographic-asset",
      "name": "COSE_Encrypt0 Envelope KEM (Hybrid / CNSA 2.0)",
      "cryptoProperties": {
        "assetType": "algorithm",
        "algorithmProperties": { "primitive": "kem", "parameterSetIdentifier": "ML-KEM-1024 / X-Wing" }
      },
      "properties": [
        { "name": "product", "value": "soraneSend (sorane-dev/send, prototype)" },
        { "name": "evidence", "value": "PR #102 / #123 / #159" },
        { "name": "status", "value": "プロトタイプ先行実装済み" }
      ]
    }
  ]
}
```

### 6. リスク・未完了課題・例外管理台帳と計画切替基準

| 課題ID | 対象プロダクト | 区分 | リスク・影響 | 暫定緩和策 | 再開トリガー | 見直し時期 |
| --- | --- | --- | --- | --- | --- | --- |
| `R-01` | `pqc`、`sites`、`moji` | 外部・標準待ち | 公開Web認証がECDSAのまま残る | 鍵交換（`X25519MLKEM768`）先行、更新自動化維持 | Cloudflare・主要ブラウザでのMTC / ML-DSA提供 | 四半期 |
| `R-02` | `docs` | 標準待ち（担い手不在） | OOXML/ODFのXML署名にPQC URIがない | 独自URIを採用せず確定版PDFのCMS署名へ寄せる | W3C #484 / IETFでの担当WG割当 | 四半期 |
| `R-03` | `docs` | 標準待ち | PDF PAdESの相互運用規則が未確定 | 分離CMSのML-DSA-87検証を先行維持 | PDF Association / ISOの形式化 | 四半期 |
| `R-04` | `docs`、`send` | プロファイル・規格待ち | HAIP/EUDIのES256固定、ISO mdocのPQC未定義 | 器をJOSE/COSEへ移し暗号アジリティを維持（[標準マップ](standards-map.md)） | HAIP/EUDI次版・ISO/IEC 18013-5改訂 | 四半期 |
| `R-05` | `docs` | 外部基盤待ち | 配布バイナリのOSコード署名が古典のまま | macOS公証等の現行署名＋BOM・SLSA整理を先行 | OSベンダーのPQCコード署名提供 | 半年ごと |
| `R-06` | `moji` | 任意拡張（低優先） | 配布フォントの来歴検証・直接実測記録が未整備 | 公開データのみ・Workers直接配信のため低優先維持 | 配布物改ざん検証要件の発生時 | 年次 |
| `R-07` | `sites` | 自社運用課題 | 来歴生成が旧生成器と後継attesterで混在 | 現行SLSA Build Level 3検証を維持（[CBOM記事](portal-supply-chain.md)） | 製品サイト次回更新時の移行検証 | 次回リリース |
| `R-08` | `send` | 自社課題（試作） | 既定署名が`ES256`、本番監査が未了 | `ML-DSA-65/87`・`CNSA 2.0` を選択式で提供し試作明記 | 外部監査・相互運用・WebCrypto標準化 | 四半期 |

> **計画の切替基準（通常 → 加速 → 緊急対応）**
>
> - **加速移行へ切り替える条件**：参照ガイダンス（NIST IR 8547改定・CRYPTREC改定等）が廃止期限を前倒しした場合、主要ブラウザ・クラウドが互換要件を変更した場合、または②（更改前提）の予定が6か月以上遅延した場合。
> - **緊急対応（break glass）へ切り替える条件**：利用中アルゴリズム（例：P-256、RSA、ML-DSA/ML-KEM）に対する実用的な解読・実装欠陥が公表された場合。影響対象のCBOM抽出・外部境界の暫定遮断またはPQC強制ポリシー（`require_pqc_encryption`等）の適用・関係者連絡を24時間以内で行う。

### 7. 自組織の移行計画へ応用するポイント

1. **類型別に当てはめる**: 5プロダクトは「公開Web」「配信基盤」「デスクトップ/業務アプリ・文書」「組織間API/メッセージング」「機密データを持たず基盤TLSで足りる公開配布系」に対応しています。
2. **完了条件を証跡で定義する**: 「コードを書いた」ではなく、公開PR・OpenSSL実測出力・CycloneDX CBOM・ACVPテストベクター・SLSA来歴など、第三者が検証できる証跡で閉じます。
3. **短期実績と中長期監視を分けて図示する**: 1か月の実績と4年のロードマップを別ガントチャートに分けると、経営層にも現場にも進捗と待ち領域が一目で伝わります。
4. **「やらない範囲」も明文化する**: `moji` のように公開データのみで基盤TLSが効いているシステムは「低優先・当面改修不要」と台帳に残すことで、本丸へ工数を集中できます。
