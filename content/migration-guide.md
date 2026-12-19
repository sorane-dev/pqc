---
type: reference
title: 移行ガイド
profile: sorane-okf/0.3
description: 各国ガイダンスの共通手順、TLS 1.3（CDN活用と注意点）、SBOM・CBOMの対象選定、ibisOffice等の整備・閲覧ツールをまとめ、いま着手すべき実務を整理します。
excludeFromList: true
---

耐量子計算機暗号（PQC）への移行に向けて、自組織で今日から何を進めるべきかを整理する常設ページです。[標準マップ](standards-map.md)が「標準・仕様が今どこまで進んでいるか」という外的条件を示すのに対し、このページは各国ガイダンスと実装状況を踏まえた実務の手順とツールをまとめます。調査時点は2026年12月19日です。

## いま何をやるべきか：3段階クイックマップ

各国の公式ガイダンスと主要プラットフォームの実装状況を重ねると、移行作業は「今すぐ着手できる対策」「可視化と優先付け」「標準や機器更新を伴う中長期対応」の3段階に分かれます。

```mermaid alt="PQC移行の3段階クイックマップ。Step 1のすぐ効く通信保護（TLS 1.3とハイブリッド鍵交換、SSH鍵交換）から、Step 2の可視化と優先付け（暗号棚卸し、SBOM・CBOM整備、ベンダー質問）へ進み、Step 3の中長期の置換（公開証明書・MTC、内部PKI、署名・HSM、標準待ち領域）につなげる。"
flowchart LR
  classDef now fill:#d9ead3,stroke:#38761d,color:#1e4620
  classDef next fill:#fff2cc,stroke:#bf9000,color:#5c4a00
  classDef later fill:#cfe2f3,stroke:#3d85c6,color:#1c3d5a

  subgraph s1["Step 1：すぐ効く通信保護"]
    TLS["TLS 1.3 +<br/>X25519MLKEM768"]:::now
    SSH["SSH鍵交換<br/>(ML-KEMハイブリッド)"]:::now
  end

  subgraph s2["Step 2：可視化と優先付け"]
    INV["優先システムの特定<br/>(HNDL・更改期間)"]:::next
    CBOM["SBOM / CBOM整備<br/>(生成・実測・閲覧)"]:::next
    VND["ベンダー・調達先への<br/>対応時期確認"]:::next
  end

  subgraph s3["Step 3：中長期の置換"]
    CERT["公開証明書・MTC<br/>(2027年以降展開)"]:::later
    PKI["内部PKI・HSM・<br/>長期検証の署名"]:::later
    WAIT["標準待ち領域の追跡<br/>(XML / SAML / 文書等)"]:::later
  end

  TLS --> INV
  SSH --> INV
  INV --> CBOM
  INV --> VND
  CBOM --> CERT
  CBOM --> PKI
  VND --> PKI
  PKI --> WAIT
```

図の色は着手の優先度を表します。緑が標準・実装が揃っており今すぐ効く領域、黄が並行して進める可視化・調達確認、青が標準やベンダー追随を見極めながら進める中長期領域です。

- **Step 1（今すぐ着手）**:
  - 公開Web・APIでTLS 1.3を有効にし、ハイブリッド鍵交換（`X25519MLKEM768`）が交渉されるか実測する。
  - CDN利用時は、エッジ側だけでなくオリジン間も確認する（オリジン改修またはTunnel）。
  - SSHクライアント・サーバーでPQCハイブリッド鍵交換の対応状況と警告有無を確認する。
- **Step 2（可視化と優先付け）**:
  - 長期秘匿データ、更改リードタイムが長い基盤、外部調達・SaaS、長期検証の署名の順に棚卸し対象を決める。
  - 静的スキャン（コード・コンテナ）、実行時観測（TLSハンドシェイク・証明書）、ベンダー回答を組み合わせて[暗号インベントリ](term-cryptographic-inventory.md)を作る。
  - [CBOM](term-cbom.md)のJSONを生成するだけでなく、担当・期限・判断を保持したまま更新できる閲覧・台帳運用を決める。
- **Step 3（中長期の置換）**:
  - 公開Web向け[ML-DSA](term-ml-dsa.md)証明書・[MTC](term-mtc.md)は提供条件とブラウザ信頼チェーンの確定を待って切り替える。
  - XML署名/暗号化、SAML、OOXML/ODF、WebAuthn/FIDOなど標準待ちの領域は、[暗号アジリティ](term-crypto-agility.md)を意識しつつ[標準マップ](standards-map.md)で追う。

## 各国ガイダンスの共通点と期限の読み方

各国の公表文書では、対象組織や期限の置き方、法的性格（法令・契約要件か、方針・勧告か）が異なります。以下の表は、主な国・地域の文書を2026年12月時点の公開情報で整理したものです。

| 国・地域 | 主な文書・発表 | 目安時期 | 法的性格・対象 | 最初に求めていること |
| --- | --- | --- | --- | --- |
| 日本 | [国家サイバー統括室「中間とりまとめ」](https://www.cas.go.jp/jp/seisaku/pqc/index.html)、[CRYPTREC暗号リスト](https://www.cryptrec.go.jp/list.html)（[CRYPTREC](term-cryptrec.md)）、[金融庁報告書](https://www.fsa.go.jp/news/r6/singi/20241126.html) | 政府機関等の工程表検討中（PQCリスト新設・意見募集を進行） | 方針・指針・調達参照先（政府機関等・金融機関） | 暗号棚卸し、優先順位付け、移行体制の検討、PQCリスト改定動向の把握 |
| 米国 | [大統領令14412](https://www.federalregister.gov/d/2026-12909)、[OMB M-26-15](https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf)、[NIST IR 8547](https://csrc.nist.gov/pubs/ir/8547/final)（[IR 8547](term-ir-8547.md)）、[NSPM-19](term-nspm-19.md) | 連邦高影響システムは鍵確立2030年末・署名2031年末（NISTは廃止時期見直しを予告） | 連邦機関向け指示・調達規則案は提案段階（[FAR規則記事](us-far-pqc-rule-2026-12-14.md)） | 公開IT・OTの棚卸しとリスク評価（[NSPM-19記事](us-nspm-19-2026-12-11.md)）、高リスク用途の優先移行（[NIST記事](nist-2026-12-03.md)） |
| 英国 | [NCSC移行日程ガイド](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines)、[TLSガイド改定](https://www.ncsc.gov.uk/blogs/post-quantum-updates-to-our-tls-guidance)、[2027年初頭支援計画](https://www.ncsc.gov.uk/blogs/supporting-the-uk-through-the-migration-to-post-quantum-cryptography) | 2028年までに棚卸し・計画、2031年までに最優先システム、2035年全体完了 | 助言・指針（大規模組織・重要インフラ等） | 「後悔しない行動」としてのTLS 1.3 PQC設定とサプライヤー把握（[NCSC日程記事](ncsc-2026-12-01.md)、[2027年支援計画記事](ncsc-pqc-support-2027-2026-12-16.md)） |
| EU（独・仏・愛等） | [EU PQCロードマップ](https://digital-strategy.ec.europa.eu/en/policies/post-quantum-cryptography)、[独BSI要請](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2026/261203_Umstieg_quantensichere_Kryptografie.html)、[仏ANSSI声明](https://cyber.gouv.fr/actualites/avis-de-lanssi-sur-avancees-permises-par-lia-et-leur-impact-sur-la-cryptographie/)、[アイルランドNCSCロードマップ](https://www.ncsc.gov.ie/pdfs/Gov-NCSC-National-Roadmap-PQC-DIGITAL.pdf) | 高リスク用途2030年末、全体2035年目標。仏は2027年から製品認定に量子リスク反映 | 政策ロードマップ・推奨・認定要件（[BSI記事](germany-bsi-2026-12-03.md)、[ANSSI記事](anssi-2026-12-04.md)、[アイルランド記事](ireland-ncsc-pqc-roadmap-2026-12-17.md)） | 暗号依存関係の棚卸し、リスク評価、サプライヤーとの更新計画確認、ハイブリッド方式の検討 |
| 豪州 | [ASD声明](https://www.cyber.gov.au/blog/acting-now-on-post-quantum-cryptography)、[ベンダー質問集](https://www.cyber.gov.au/publication/post-quantum-questions-to-ask-your-vendors) | 2026年末までに計画具体化・着手 | 助言・ガイドライン（重要システム・長期保護データ） | 保護目標と依存関係の記録、CBOM整備、調達・更新時のベンダー確認（[ASD記事](australia-asd-2026-12-03.md)） |
| 韓国 | [科学技術情報通信部・KISA民間転換ガイド草案](https://www.msit.go.kr/bbs/view.do?sCode=user&mId=&mPid=&bbsSeqNo=94&nttSeqNo=3188067) | 民間重要システムは2031年までの先行転換を勧告 | 草案・勧告（義務ではない） | 暗号資産把握、リスクと転換難易度の分離評価、金融取引・決済の優先（[韓国ガイド記事](south-korea-private-pqc-guide-2026-12-09.md)） |

期限の数字だけをそのまま受け取る前に、法令・契約上の義務か、行政機関の方針・勧告かを区別することが重要です。そのうえで、どの国の文書を見ても最初に求めている内容は、**①TLS 1.3等の鍵交換対策、②暗号棚卸しと優先順位付け、③サプライヤー・ベンダーへの確認**の3点でほぼ一致しています。

## Step 1：TLS 1.3のPQC移行（CDN活用で済む範囲と注意点）

通信の鍵交換は、今傍受して将来復号する攻撃（[HNDL](term-hndl.md)）への直接的な対策です。従来のX25519と[ML-KEM](term-ml-kem.md)を組み合わせた[ハイブリッド鍵交換](term-hybrid-key-exchange.md)（[X25519MLKEM768](term-x25519mlkem768.md) / [RFC 10024](https://www.rfc-editor.org/info/rfc10024/)）は、主要ブラウザ、CDN、OpenSSL 3.5等で既に利用できます。

公開WebサイトにCloudflareなどのCDNを噛ませると、**入口（利用者〜CDNエッジ間）**の対応は最小限の設定変更で済みます。一方で、CDNを前に置いただけでシステム全体が耐量子化されるわけではありません。

```mermaid alt="利用者からCDNエッジ、オリジンサーバーへ至る2つのTLS区間。利用者〜CDNエッジ間はTLS 1.3有効化でハイブリッド鍵交換に対応しやすい一方、CDNエッジ〜オリジン間はオリジン側のTLS対応またはCloudflare Tunnelが必要。"
flowchart LR
  classDef done fill:#d9ead3,stroke:#38761d,color:#1e4620
  classDef action fill:#fff2cc,stroke:#bf9000,color:#5c4a00

  U["利用者<br/>(対応ブラウザ等)"]
  E["CDNエッジ<br/>(Cloudflare等)"]
  O["オリジンサーバー<br/>(自組織・クラウド)"]

  U <-->|"① TLS 1.3 + X25519MLKEM768<br/>(既定で対応しやすい)"| E
  E <-->|"② 要対応：オリジン更新 or<br/>Cloudflare Tunnel (cloudflared)"| O

  class U,E done
  class O action
```

CDNを活用する際は、次の3点を切り分けて確認します。

1. **エッジ〜オリジン間が古典暗号のまま残る**: CDNの向こう側にあるオリジンサーバーへの通信は、CDNがTLSクライアントになります。[Cloudflareのオリジン向けPQC文書](https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/)や[Automatic Key Exchangeの案内](https://blog.cloudflare.com/automatic-key-exchange-for-origins/)にある通り、オリジン側をOpenSSL 3.5・BoringSSL・rustls等でTLS 1.3＋`X25519MLKEM768`対応にするか、オリジンの改修が難しい場合は**Cloudflare Tunnel（`cloudflared`）**（既定でPQ鍵交換を使用）で区間を保護します（[Cloudflare移行手順記事](cloudflare-2026-12-11.md)）。
2. **鍵交換と証明書認証は別**: CDNで今すぐ移行できるのは鍵交換（通信内容の機密性）です。サーバー認証に使う公開Web向けの[ML-DSA](term-ml-dsa.md)証明書や[MTC](term-mtc.md)は2027年以降の段階展開であり、提供条件とブラウザの信頼チェーンが整ってから切り替える流れになります（進捗は[標準マップ](standards-map.md)参照）。
3. **互換性・TLS 1.2依存とミドルボックス**: TLS 1.3を最低バージョンへ引き上げる前に、アクセスログでTLS 1.2以前のクライアント、API連携、クローラー、Atomリーダー等の有無を確認します。また、`X25519MLKEM768`では`ClientHello`が大きくなるため、旧来のファイアウォールやロードバランサで接続失敗が起きないか実測します。

### TLS 1.3のハイブリッド鍵交換を確かめるコマンド

ML-KEM対応のOpenSSL 3.5以降で、`X25519MLKEM768`と`X25519`の両方を指定し、`Negotiated TLS1.3 group`・`Signature type`・`Verification`を記録します。実際の測定例と読み方は、[pqc.sorane.devのTLS実測記事](portal-tls.md)で公開しています。

```sh
for group in X25519MLKEM768 X25519; do
  openssl s_client -connect example.com:443 -servername example.com \
    -tls1_3 -groups "$group" -verify_hostname example.com \
    -verify_return_error -brief </dev/null
done
```

SSHについても同様に、鍵交換（[SSHのPQC鍵交換](term-ssh-key-exchange.md)）と認証鍵（ホスト鍵・ユーザー鍵）を分けて点検します。[OpenSSH公式のPQCガイド](https://www.openssh.org/pq.html)に沿って対向機器の対応と警告の有無を確認し、鍵生成の既定値変更のような認証鍵側の動きもあわせて追います（[OpenSSH記事](openssh-2026-12-05.md)）。

## Step 2：どのシステムからSBOM・CBOMを作るか

棚卸しでは、よく並ぶ3つの言葉の役割を分けておくと作業が散らかりにくくなります。

| 用語 | 何を記録するか | 移行実務での使いどころ |
| --- | --- | --- |
| [SBOM](term-sbom.md)（ソフトウェア部品表） | 利用ライブラリ、パッケージ、OS・コンテナ部品と版 | 脆弱な暗号ライブラリやPQC未対応版の特定 |
| [CBOM](term-cbom.md)（暗号部品表） | アルゴリズム、鍵長、モード、証明書、プロトコル、API呼び出し | 機械可読な形式（CycloneDX 1.6/1.7等）での暗号資産把握 |
| [暗号インベントリ](term-cryptographic-inventory.md) | CBOMの内容に加え、担当者、保護対象データの保持期間、更改時期、置換可否 | 移行順序の決定、予算・ベンダー調整、監査対応 |

全システムを一度に完璧に調べる必要はありません。各国のガイドラインと同様に、次の4区分で優先順位を付けて着手します。

| 対象カテゴリ | 具体的なシステム例 | なぜ優先するか | 最初に集める情報 |
| --- | --- | --- | --- |
| **最優先（HNDLリスク高）** | 個人情報・金融・医療・営業秘密を扱う公開Web/API、拠点間VPN、長期保存バックアップ暗号化 | 今の通信・保存データが将来の復号対象になり得るため | 通信経路ごとのTLS/VPNバージョン、鍵交換方式、データ保持期間 |
| **高優先（更改リードタイム長）** | 決済・社会インフラ、内部PKI・[HSM](term-hsm.md)・[KMS](term-kms.md)、組み込み・ネットワーク機器 | ハードウェア交換や認証取得に年単位の期間がかかるため | 機器の型番・ファームウェア版、暗号更新の可否、サポート終了時期 |
| **並行着手（外部調達・SaaS）** | 商用パッケージ、クラウドサービス、委託先システム | 自社でソースコードを持たず、独自改修ができないため | ベンダーへのSBOM/CBOM提供可否、PQC対応時期（[豪ASDベンダー質問集](https://www.cyber.gov.au/publication/post-quantum-questions-to-ask-your-vendors)等） |
| **計画対象（長期検証が必要な署名）** | ファームウェア署名、ルート/中間CA、電子契約・公文書・コンテンツ来歴（C2PA等） | 署名検証の有効期間が長く、方式差し替えの設計が必要なため | 署名方式・ハッシュ、検証側SDKや信頼リストの対応状況（[標準マップ](standards-map.md)） |

### 3層で揃える棚卸し

ソースコードの解析だけでは、実行環境の設定や外部サービスとの実際の接続までは見えません。実務では、**①静的スキャン**（ソースコード・ロックファイル・コンテナ）、**②実行時観測**（TLSハンドシェイク・実証明書）、**③調達・ベンダー回答**の3層を組み合わせて[暗号インベントリ](term-cryptographic-inventory.md)にまとめます。[pqc.sorane.devのSBOM/CBOM記事](portal-supply-chain.md)では、ビルド成果物とJavaScriptの暗号API呼び出し、そして公開ホストで観測したTLS情報を1つの`cbom.json`へ記録する実例を紹介しています。開発基盤のアラート機能（[GitHub AI Scan記事](github-ai-scan-crypto-alerts-2026-12-18.md)）も出発点になりますが、単独では完全な棚卸しにならない前提で組み合わせます。

## CBOMの整備・観測・閲覧に使えるツール

CBOM整備でつまずきやすいのは、「スキャンしてJSONを作れても、開発・情シス・監査の間で読んで更新を回しにくい」という運用面です。ツールは**生成・実測・閲覧と台帳運用・検証共有**の役割ごとに選びます。

```mermaid alt="CBOMの整備と運用のワークフロー。生成ツールで静的解析したJSONと、実測ツールで得たTLS・証明書観測を合わせ、ibisOffice等の閲覧・台帳運用ツールで担当・期限・判断を管理し、必要に応じてSLSA来歴等で検証・共有する。"
flowchart LR
  classDef gen fill:#e8f3ed,stroke:#14583f,color:#162a25
  classDef obs fill:#fff2cc,stroke:#bf9000,color:#5c4a00
  classDef view fill:#cfe2f3,stroke:#3d85c6,color:#1c3d5a

  G["生成（静的・コンテナ）<br/>cdxgen / CBOMkit 等"]:::gen
  O["実測（TLS・証明書）<br/>OpenSSL / bssl / CDNログ"]:::obs
  V["閲覧・台帳運用<br/>ibisOffice / CBOMkit UI"]:::view
  S["検証・共有<br/>SLSA来歴等"]:::gen

  G --> V
  O --> V
  V --> S
```

| 工程 | ツール | 種別 | 主な用途と特徴 |
| --- | --- | --- | --- |
| 生成 | [`cdxgen`](https://github.com/cdxgen/cdxgen) | OSS・CLI | OWASP CycloneDX公式。`cbom`モードや`tracebom`でCycloneDX 1.7形式を出力し、Java/Python/.NET/JS/TSやキーストア走査、実行時トレースに対応 |
| 生成・検査 | [`CBOMkit`](https://github.com/cbomkit/cbomkit) / [`CBOMkit-theia`](https://github.com/PQCA/cbomkit-theia) | OSS・Web/CLI | Linux Foundation / PQCAのツール群。ソースコードやコンテナイメージ・ディレクトリを走査し、Web UIでの閲覧と耐量子チェックが可能 |
| 発見の入口 | [GitHub AI Scan](https://blog.github.com/changelog/2026-12-18-ai-scan-support-for-cryptographic-strength-and-pqc-migration-alerts-public-previ/) | 開発基盤 | リポジトリ内の「弱い暗号」と「古典暗号」を指摘。完全な棚卸しではなく優先付けの出発点（[解説記事](github-ai-scan-crypto-alerts-2026-12-18.md)） |
| 発見・統合 | [IBM Quantum Safe Explorer](https://www.ibm.com/think/news/ibm-quantum-safe-security-software-update-cryptographic-defenses) | 商用 | ソースコード走査に加え、アプリの通信インターフェース特定や暗号ポリシー違反検出に対応（[解説記事](ibm-quantum-safe-explorer-2026-12-15.md)） |
| 実測・観測 | [OpenSSL 3.5+ `s_client`](https://docs.openssl.org/3.5/man1/openssl-s_client/)、BoringSSL `bssl`、Cloudflareログ | CLI・基盤ログ | 実際の接続で交渉された鍵交換グループ（`X25519MLKEM768`等）や証明書署名、`OriginTLSKeyExchangeGroup`を観測記録として取得（[実測記事](portal-tls.md)） |
| 閲覧・台帳運用 | [`ibisOffice`](https://github.com/ibisjp/ibis-office)（ver.0.8.11〜） | OSS・デスクトップ/Web | 株式会社アイビスによるRust/GPUI製オフィススイート（AGPL-3.0と商用ライセンスのデュアルライセンス）。CycloneDXのSBOM・CBOMやOSV-ScannerのJSONを脆弱性・資産確認用の表として開き、**担当・期限・判断を残したまま更新できる**（[2026年12月11日発表](https://prtimes.jp/main/html/rd/p/000000101.000015594.html)） |
| 来歴検証・公開 | `soraneSites` + `slsa-verifier` | OSS・CI | 公開配信物とSBOM/CBOMを[SLSA](term-slsa.md)の署名付き来歴で結び付けて照合する実践例（[公開事例記事](portal-supply-chain.md)） |

### 閲覧・台帳運用に`ibisOffice`を使う意味

開発チームやCIが出力したCycloneDX JSONをそのまま会議・監査・ベンダー調整に持ち込むと、非エンジニアが内容を確認しづらく、表計算ソフトへ手作業で転記すると「再スキャンのたびに過去の判断メモが上書きされて消える」問題が起きます。

[`ibisOffice`](https://github.com/ibisjp/ibis-office)（0.8.11以降）は、CycloneDXのSBOM・CBOMやOSV-ScannerのJSONを表として開き、担当・期限・判断を残したまま更新できる点が実務にかみ合います。Windows・macOS・Linuxのデスクトップ版に加えてWebGPU対応ブラウザ版もあり、ローカルファイルを開いた場合の内容は外部サーバーへ送信されない仕様と案内されています。社内の未公開CBOMを扱う場合は、デスクトップ版やブラウザ版の運用ポリシーとライセンス条件（AGPL-3.0 / 商用）を確認したうえで導入します。

## Step 3：中長期で進める領域と、次に確認するページ

通信の鍵交換と棚卸しの次に控えるのは、標準化やエコシステム追随が段階的に進む領域です。

- **公開証明書と認証**: 従来型X.509への[ML-DSA](term-ml-dsa.md)導入や[MTC](term-mtc.md)の展開時期、クラウド各社の提供予定（例：[AWS進捗記事](aws-pqc-migration-2026-12-17.md)）。
- **内部PKI・ハードウェア・文書署名**: [HSM](term-hsm.md)・[KMS](term-kms.md)の更新計画、XML署名/暗号化・SAML・OOXML/ODF・WebAuthn/FIDOなど標準待ち領域の動向。

これらの領域では、無理に独自方式を先取りせず、[暗号アジリティ](term-crypto-agility.md)（方式や設定を後から差し替えられる設計）を確保しながら移行条件を監視します。

- 仕様・標準化の最新状態：[標準マップ](standards-map.md)
- 個別の疑問への回答：[FAQ](faq.html)
- 一次資料・ガイドライン索引：[関連文書](cms-documents.html)
- このサイト自身での実測・検証記録：[pqc.sorane.devのTLS実測](portal-tls.md)、[SBOM・CBOMと来歴検証](portal-supply-chain.md)

## 未確認事項・今後の拡張

- `ibisOffice`でのCycloneDX CBOM JSONの具体的な取り込み列・再更新時の挙動（今後、技術解説記事として実測手順をまとめる予定）
- Cloudflare以外の主要CDN各社における、エッジ〜オリジン間のPQC鍵交換・認証の対応状況比較
- 2027年初頭に予定されている各国ガイダンスの更新（英NCSCの「後悔しない行動」・サプライヤー質問集・IPsec/PKI指針、米FAR調達規則案の公表内容など）の反映

## 更新履歴

- 2026年12月19日：初版公開。各国ガイダンスの比較、TLS 1.3移行におけるCDN活用と注意点、SBOM・CBOMの対象選定、ibisOfficeを含む整備・閲覧ツールを整理。
