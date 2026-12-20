---
type: reference
title: 移行ガイド
profile: sorane-okf/0.3
description: 各国ガイダンスの共通手順、TLS 1.3（CDN活用と注意点）、リプレース時期を軸にしたトリアージ、ibisOffice等の整備・閲覧ツール、待つ領域とOIDC/JOSE・CBOR/COSE・PDF等へ乗り換える領域の移行パスをまとめます。
excludeFromList: true
---

耐量子計算機暗号（PQC）への移行に向けて、自組織で今日から何を進めるべきかを整理する常設ページです。[標準マップ](standards-map.md)が「標準・仕様が今どこまで進んでいるか」という外的条件を示すのに対し、このページは各国ガイダンスと実装状況を踏まえた実務の手順、トリアージの考え方、ツールをまとめます。調査時点は2026年12月19日です。

## いま何をやるべきか：3段階クイックマップ

各国の公式ガイダンスと主要プラットフォームの実装状況を重ねると、移行作業は「今すぐ着手できる通信保護」「リプレース時期を踏まえたトリアージと可視化」「標準化や移行見通しが立たない領域の回避・追跡」の3段階に分かれます。

```mermaid alt="PQC移行の3段階クイックマップ。Step 1のすぐ効く通信保護（TLS 1.3とハイブリッド鍵交換、SSH鍵交換）から、Step 2のトリアージと可視化（リプレース時期の分類、SBOM・CBOM整備、ベンダー質問）へ進み、Step 3の見通しが立たない領域の扱いと追跡（公開証明書・MTC、XML・SAML、FIDO・身分証、長期署名）につなげる。"
flowchart LR
  classDef now fill:#d9ead3,stroke:#38761d,color:#1e4620
  classDef next fill:#fff2cc,stroke:#bf9000,color:#5c4a00
  classDef later fill:#cfe2f3,stroke:#3d85c6,color:#1c3d5a

  subgraph s1["Step 1：すぐ効く通信保護"]
    TLS["TLS 1.3 +<br/>X25519MLKEM768"]:::now
    SSH["SSH鍵交換<br/>(ML-KEMハイブリッド)"]:::now
  end

  subgraph s2["Step 2：トリアージと可視化"]
    TRI["リプレース時期で分類<br/>(廃止・更改・改修・レガシー)"]:::next
    CBOM["SBOM / CBOM整備<br/>(生成・実測・閲覧)"]:::next
    VND["ベンダー・調達先への<br/>対応時期確認"]:::next
  end

  subgraph s3["Step 3：中長期・見通し未確定領域"]
    CERT["公開証明書・MTC<br/>(2027年以降展開)"]:::later
    WAIT["標準待ち領域の回避・追跡<br/>(XML / SAML / FIDO / C2PA等)"]:::later
  end

  TLS --> TRI
  SSH --> TRI
  TRI --> CBOM
  TRI --> VND
  CBOM --> CERT
  CBOM --> WAIT
  VND --> WAIT
```

図の色は着手の優先度を表します。緑が標準・実装が揃っており今すぐ効く領域、黄が並行して進めるトリアージ・棚卸し・調達確認、青が標準やベンダー追随を見極めながら回避策と追跡を回す領域です。

- **Step 1（今すぐ着手）**:
  - 公開Web・APIでTLS 1.3を有効にし、ハイブリッド鍵交換（`X25519MLKEM768`）が交渉されるか実測する。
  - CDN利用時は、エッジ側だけでなくオリジン間も確認する（オリジン改修またはTunnel）。
  - SSHクライアント・サーバーでPQCハイブリッド鍵交換の対応状況と警告有無を確認する。
- **Step 2（トリアージと可視化）**:
  - 目標期限と各システムの廃止・リプレース予定時期を突き合わせ、個別改修の対象を絞り込む。
  - 静的スキャン（コード・コンテナ）、実行時観測（TLSハンドシェイク・証明書）、ベンダー回答を組み合わせて[暗号インベントリ](term-cryptographic-inventory.md)を作る。
  - [CBOM](term-cbom.md)のJSONを生成するだけでなく、担当・期限・判断を保持したまま更新できる閲覧・台帳運用を決める。
- **Step 3（待つ領域と乗り換える領域）**:
  - PDF署名（PAdES）や公開WebのTLS証明書（[MTC](term-mtc.md) / [ML-DSA](term-ml-dsa.md)）、WebAuthn/FIDO、C2PAは基盤の標準化が進んでいるため、更新自動化や再登録運用を整えながら標準・SDKの対応を待つ。
  - SAML・XML署名/暗号化・OOXML/ODF署名など担い手不在のXML系は標準を待ち続けず、リプレースに合わせてOIDC/JOSE、CBOR/COSE、CMS/PDF、SD-JWT VC / ISO mdocなど別規格へ段階的に乗り換える（仕様の最新状態は[標準マップ](standards-map.md)で追跡）。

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

## Step 2：トリアージとSBOM・CBOM整備

すべてのシステムを同時に詳しく調査・改修しようとすると、移行作業は途中で止まります。まず**目標期限（例：高リスク系は2030〜2031年、全体は2035年）**を置き、各システムの廃止予定・リプレース予定時期と突き合わせて、個別改修の本丸を絞り込みます。

### 目標期限 × リプレース時期による4レーンのトリアージ

```mermaid alt="目標期限とリプレース時期による4レーンのトリアージ手順。システム一覧を棚卸し台帳へ登録し、目標期限前に廃止予定なら①個別改修の対象外（長期保管データと廃止までの高機密通信は別確認）、目標期限前にリプレース予定なら②次期更改のRFP・設計へPQC対応や暗号アジリティを組み込み、保守継続中で改修・更新可能なら③詳細CBOM整備と個別改修の本丸、保守終了・改修不能なら④暫定措置で時間稼ぎしつつ撤去を前倒しする。②と③は3層棚卸しで暗号インベントリ化し、標準待ち領域はStep 3へ引き継ぐ。"
flowchart TD
  classDef stop fill:#d9ead3,stroke:#38761d,color:#1e4620
  classDef rfp fill:#cfe2f3,stroke:#3d85c6,color:#1c3d5a
  classDef main fill:#fff2cc,stroke:#bf9000,color:#5c4a00
  classDef legacy fill:#f4cccc,stroke:#cc0000,color:#660000
  classDef inv fill:#e8f3ed,stroke:#14583f,color:#162a25

  Q0["システム一覧を棚卸し台帳へ登録<br/>(目標期限・データ保持期間・更改予定)"]
  Q1{"目標期限前に<br/>廃止予定か？"}
  Q2{"目標期限前に<br/>リプレース予定か？"}
  Q3{"保守継続中で<br/>改修・更新可能か？"}

  L1["① 個別改修の対象外<br/>※長期保管データ・廃止までの<br/>高機密通信のみ切り分けて確認"]:::stop
  L2["② 次期更改のRFP・設計へ<br/>PQC対応 / 暗号アジリティを組込<br/>※遅延トリガー・暫定保護を設定"]:::rfp
  L3["③ 詳細CBOM整備・個別改修の本丸<br/>(ソフト更新か機器/HSM交換か切分け)"]:::main
  L4["④ 暫定措置で時間稼ぎ＋撤去前倒し<br/>(公開停止・分離・VPN/Tunnel保護)"]:::legacy

  INV["3層棚卸しで暗号インベントリ化<br/>①静的スキャン＋②実測＋③ベンダー回答"]:::inv
  S3["標準待ち領域はStep 3へ<br/>(回避策・更改時乗り換え・再開監視)"]:::rfp

  Q0 --> Q1
  Q1 -->|はい| L1
  Q1 -->|いいえ| Q2
  Q2 -->|はい| L2
  Q2 -->|いいえ| Q3
  Q3 -->|はい| L3
  Q3 -->|いいえ| L4
  L2 --> INV
  L3 --> INV
  INV --> S3
```

図の色は対応レーンを表します。緑が対象外（切り分け確認のみ）、青が更改・追跡に載せる領域、黄が個別改修の本丸、赤が暫定措置と撤去前倒しの対象です。各レーンの条件と注意点は次の表で整理します。

| トリアージ区分 | 該当するシステム | 基本方針 | 見落としやすい注意点 |
| --- | --- | --- | --- |
| **① 期限前に廃止予定** | 目標期限より前に廃棄が確定しているシステム | **個別改修の対象外**とする | 廃棄後も**長期保管する暗号化データ・バックアップ**や、廃止までの**高機密通信（HNDL）**は切り離して評価する |
| **② 期限前にリプレース予定** | 今後1〜3年、または目標期限までに刷新が決まっているシステム | 現行への延命パッチは避け、**次期更改のRFP・調達要件・設計にPQC対応（または暗号アジリティ・CBOM提出）を組み込む** | **更改遅延時の見直しトリガー**をあらかじめ決めておく。高リスク通信なら更改完了までCDNやVPN等で保護する |
| **③ 期限までにリプレースが来ない** | 長期稼働し、目標期限を越えて現行のまま使い続けるシステム | **詳細なCBOM整備と個別改修・移行計画の本丸** | ソフトウェア更新で済むか、[HSM](term-hsm.md)・[KMS](term-kms.md)・ネットワーク機器等のハードウェア交換が必要かを早期に切り分ける |
| **④ 更改未定・EOSL超過のレガシー** | 改修不能・ベンダー保守終了・塩漬けのシステム | **暫定措置で時間を稼ぎつつ、撤去・刷新を前倒しする** | 外部公開停止、ネットワーク分離、前段プロキシやPQC対応VPN/トンネルで保護する。ただし暫定措置は置換の代替にはならない（[韓国ガイド記事](south-korea-private-pqc-guide-2026-12-09.md)、[NSPM-19記事](us-nspm-19-2026-12-11.md)） |

### トリアージの精度を上げる4つの観点

リプレース時期の4区分に加えて、次の4点を台帳の判断項目として持たせると、着手順序の取り違えを防げます。

1. **データの秘匿期間＋移行所要期間（Moscaの不等式の考え方）**: 今の通信・保存データを何年守る必要があるか（X）と、移行に何年かかるか（Y）の合計が目標年を超えるかで見積もります。これにより、今すぐ影響する通信・保存暗号化（[HNDL](term-hndl.md)）と、Q-Day前は偽造されない短期の署名・認証を区別できます。
2. **リスクと改修難易度・コストの分離評価**: 難しいシステムを後回しにすると決済・基幹系が取り残されます。リスク高×難易度低（CDN/TLS 1.3設定など）は即実行し、リスク高×難易度高（基幹・HSM・組み込み機器など）は早期に予算確保とPoCへ着手します（[韓国ガイド記事](south-korea-private-pqc-guide-2026-12-09.md)）。
3. **自社完結か、対向システム調整が必要か**: API連携先、取引先、認証器、決済網など、相手がある境界は自組織だけで切り替えられません。台帳に「自社完結／対向調整要」の区分を持たせると、移行リードタイムの見誤りを減らせます。
4. **計画の切り替え条件（通常／加速／緊急）**: リプレース前提で先送りした案件が遅延した場合や、AI・量子研究の進展で移行期限が前倒しされた場合に備え、見直しトリガーを決めておきます。通常移行だけでなく加速移行・緊急対応（break glass）の枠組みも参考になります（[Aspen Digital記事](aspen-digital-qday-resources-2026-12-14.md)）。

### SBOM・CBOM・暗号インベントリの役割と対象選定

トリアージで③（本丸）や②（次期調達要件の確認対象）に残ったシステムから、次の3つの粒度を分けて部品表・台帳を整えます。

| 用語 | 何を記録するか | 移行実務での使いどころ |
| --- | --- | --- |
| [SBOM](term-sbom.md)（ソフトウェア部品表） | 利用ライブラリ、パッケージ、OS・コンテナ部品と版 | 脆弱な暗号ライブラリやPQC未対応版の特定 |
| [CBOM](term-cbom.md)（暗号部品表） | アルゴリズム、鍵長、モード、証明書、プロトコル、API呼び出し | 機械可読な形式（CycloneDX 1.6/1.7等）での暗号資産把握 |
| [暗号インベントリ](term-cryptographic-inventory.md) | CBOMの内容に加え、担当者、データ保持期間、更改予定、対向調整要否、置換可否 | 4レーンのトリアージ、予算・ベンダー調整、監査対応 |

詳細な棚卸しの着手優先度は、トリアージ区分と掛け合わせて次のように置きます。

- **長期秘匿データ（HNDLリスク高）**: 個人情報・金融・医療・営業秘密を扱う公開Web/API、拠点間VPN、長期保存バックアップ暗号化。
- **更改リードタイムが長い基盤**: 決済・社会インフラ、内部PKI・[HSM](term-hsm.md)・[KMS](term-kms.md)、組み込み・ネットワーク機器。
- **外部調達・SaaS（並行着手）**: 自社でソースコードを持たない商用製品・クラウド・委託先。ベンダーへSBOM/CBOM提供可否とPQC対応時期を照会する（[豪ASDベンダー質問集](https://www.cyber.gov.au/publication/post-quantum-questions-to-ask-your-vendors)等）。
- **長期検証が必要な署名**: ファームウェア署名、ルート/中間CA、電子契約・公文書・コンテンツ来歴（C2PA等）。

### 3層で揃える棚卸し

ソースコードの解析だけでは、実行環境の設定や外部サービスとの実際の接続までは見えません。実務では、**①静的スキャン**（ソースコード・ロックファイル・コンテナ）、**②実行時観測**（TLSハンドシェイク・実証明書）、**③調達・ベンダー回答**の3層を組み合わせて[暗号インベントリ](term-cryptographic-inventory.md)にまとめます。[pqc.sorane.devのSBOM/CBOM記事](portal-supply-chain.md)では、ビルド成果物とJavaScriptの暗号API呼び出し、そして公開ホストで観測したTLS情報を1つの`cbom.json`へ記録する実例を紹介しています。開発基盤のアラート機能（[GitHub AI Scan記事](github-ai-scan-crypto-alerts-2026-12-18.md)）も出発点になりますが、単独では完全な棚卸しにならない前提で組み合わせます。

## CBOMの整備・観測・閲覧に使えるツール

CBOM整備でつまずきやすいのは、「スキャンしてJSONを作れても、開発・情シス・監査の間で読んで更新を回しにくい」という運用面です。ツールは**生成・実測・閲覧と台帳運用・継続運用と共有**の役割ごとに選びます。

```mermaid alt="CBOMの整備と運用のワークフロー。生成ツールで静的解析したJSONと、実測ツールで得たTLS・証明書観測を合わせ、ibisOffice等の閲覧・台帳運用ツールで担当・期限・判断を管理し、継続運用や監査共有へつなげる。"
flowchart LR
  classDef gen fill:#e8f3ed,stroke:#14583f,color:#162a25
  classDef obs fill:#fff2cc,stroke:#bf9000,color:#5c4a00
  classDef view fill:#cfe2f3,stroke:#3d85c6,color:#1c3d5a

  G["生成（静的・コンテナ）<br/>cdxgen / CBOMkit 等"]:::gen
  O["実測（TLS・証明書）<br/>OpenSSL / bssl / CDNログ"]:::obs
  V["閲覧・台帳運用<br/>ibisOffice / CBOMkit UI"]:::view
  S["継続運用・監査共有<br/>(台帳更新・来歴検証)"]:::gen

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
| 閲覧・台帳運用 | [`ibisOffice`](https://github.com/ibisjp/ibis-office)（ver.0.8.11〜） | OSS・デスクトップ/Web | 株式会社アイビスによるRust/GPUI製オフィススイート。`AGPL-3.0-only` で無償公開（製品・サービス組込み等でAGPL義務を負えない場合の商用ライセンスは条件・価格とも個別問い合わせ。[COMMERCIAL-LICENSE.md](https://github.com/ibisjp/ibis-office/blob/main/COMMERCIAL-LICENSE.md)）。CycloneDXのSBOM・CBOMやOSV-ScannerのJSONを脆弱性・資産確認用の表として開き、**担当・期限・判断を残したまま更新できる**（[2026年12月11日発表](https://prtimes.jp/main/html/rd/p/000000101.000015594.html)） |

### 閲覧・台帳運用に`ibisOffice`を使う意味とライセンス確認

開発チームやCIが出力したCycloneDX JSONをそのまま会議・監査・ベンダー調整に持ち込むと、非エンジニアが内容を確認しづらく、表計算ソフトへ手作業で転記すると「再スキャンのたびに過去の判断メモが上書きされて消える」問題が起きます。

[`ibisOffice`](https://github.com/ibisjp/ibis-office)（0.8.11以降）は、CycloneDXのSBOM・CBOMやOSV-ScannerのJSONを表として開き、担当・期限・判断を残したまま更新できる点が実務にかみ合います。Windows・macOS・Linuxのデスクトップ版に加えてWebGPU対応ブラウザ版もあり、ローカルファイルを開いた場合の内容は外部サーバーへ送信されない仕様と案内されています。

評価・利用にあたっては、まずライセンス条件を認識しておく必要があります。`ibisOffice`はGitHub上で**AGPL-3.0-only**として無償公開されており、手元での閲覧・評価はOSSとして利用できます。一方で、改変した版の配布やネットワーク越しに利用者へサービス提供する場合は、そのソースコード全体をAGPL-3.0で公開する義務が生じます（[COMMERCIAL-LICENSE.md](https://github.com/ibisjp/ibis-office/blob/main/COMMERCIAL-LICENSE.md)）。製品・サービスへの組み込みなどAGPL-3.0の条件を満たせない用途向けの商用ライセンスは、一般向けの定額販売ではなく条件・価格とも個別問い合わせと案内されているため、デスクトップ版での利用かWebシステムへの組込みかを含め、自組織のOSS利用・情報管理ポリシーと照らし合わせて評価・利用します。

## Step 3：待つ領域と乗り換える領域 — 形式別の具体的な移行パス

通信の鍵交換と棚卸しの次に迷いやすいのが、「今の形式のまま待ってよいのか、それとも別の規格へ乗り換えるべきなのか」という判断です。結論から言うと、**基盤の標準化が動いている領域**は形式を捨てずに下準備しながら待てますが、**W3C XML Security WG解散で担い手不在のXML系**は標準化を待ち続けるより、リプレースに合わせて別規格へ段階的に乗り換える方が現実的です。

```mermaid alt="待ってよい領域と乗り換えを検討すべき領域の移行パス一覧図。待ってよい領域はPDF署名（PAdES）、公開Web TLS証明書、WebAuthn・FIDO、C2PA来歴。乗り換えを検討すべきXML系は、SAML 2.0からOIDC・JOSEへ、XML署名・電文からJWS・SD-JWTやCBOR・COSE、CMSへ、Word・Excel・ODF署名からPDF化してPAdES署名へ、属性証明・デジタル身分証はSD-JWT VCやISO mdocへ段階的に移る。"
flowchart LR
  classDef wait fill:#fff2cc,stroke:#bf9000,color:#5c4a00
  classDef blocked fill:#f4cccc,stroke:#cc0000,color:#660000
  classDef target fill:#d9ead3,stroke:#38761d,color:#1e4620

  subgraph keep["待ってよい領域（下準備＋監視）"]
    PDF["PDF署名 (PAdES)<br/>基盤CMSはPQC完了 → 仕様待ち"]:::wait
    WEB["公開Web TLS証明書<br/>ACME自動化 → MTC / ML-DSA待ち"]:::wait
    FIDO["WebAuthn / FIDO<br/>再登録運用整備 → CTAP次版待ち"]:::wait
    C2PA["C2PA来歴<br/>仕様先行 → SDK・信頼リスト待ち"]:::wait
  end

  subgraph migrate["乗り換えを検討すべき領域（XML系）"]
    SAML["SAML 2.0"]:::blocked --> OIDC["OIDC / JOSE<br/>(RFC 9964完了)"]:::target
    XML["XML署名・電文<br/>(XMLDSIG / XAdES等)"]:::blocked --> JCOSE["JWS / SD-JWT または<br/>CBOR / COSE (RFC 9964完了)"]:::target
    XML --> CMS["CMS署名コンテナ<br/>(RFC 9882等完了)"]:::target
    OOXML["Word / Excel / ODF署名"]:::blocked --> PDFOUT["確定版をPDF化して<br/>PAdES署名へ寄せる"]:::target
    IDXML["属性証明・デジタル身分証"]:::blocked --> IDNEW["SD-JWT VC / ISO mdoc<br/>(器を移しつつプロファイル待ち)"]:::wait
  end
```

図の色は基本方針を表します。黄が「今の器を維持しつつ下準備して待つ（または器を移しつつプロファイル待ち）」、赤が「標準化の担い手が不在で詰まっている出発点」、緑が「PQC標準化が完了・進行している移行先」です。

### 形式・用途別の移行パス早見表

何をどうしてよいか分からないときは、まず自社で使っている仕組みを次の表に当てはめ、「今日からやること」の順に手を動かします。

| いま使っている仕組み | 基本判定 | 具体的な移行先 | 今日からやること（手順） | 確認・再開トリガー |
| --- | --- | --- | --- | --- |
| **PDF署名（PAdES）** | **待ってよい（下準備のみ）** | PDF / PAdESのまま（基盤のCMSはRFC 9882・9936・9814・10082でPQC標準化済み） | 形式を乗り換える必要はありません。既存の長期検証文書（PAdES-LTA等）のタイムスタンプ期限、再付与手順、署名鍵と検証ツールの版を棚卸ししておきます | PDF Association / ISOでのSubFilter・検証規則の形式化、RFC 3161 TSAのPQC対応 |
| **Word / Excel / LibreOfficeの文書署名（OOXML / ODF署名）** | **運用を切り替える** | **確定版をPDF化してPAdES（CMS）で署名**、またはファイル全体を**CMS / COSEの外部署名**で包む | 編集用ファイル（`.docx` / `.xlsx` / `.odt`）へ直接XML署名を付ける新規業務を増やしません。承認・保管用はPDF変換後に署名する運用へ寄せます | W3C / IETFのXML URI担い手確定（PDF・CMS運用へ寄せれば待たずに済みます） |
| **SAML 2.0（企業SSO・外部認証連携）** | **リプレース時に乗り換える** | **OpenID Connect（OIDC / OAuth 2.0 + JOSE）**（JOSEのML-DSA署名はRFC 9964完了、KEM・複合もWG進行中） | ①新規SaaS・システム連携は原則OIDCを選びます。②既存SAMLはIdP / SP更改時にOIDC化を要件化します。③移行までの間は通信路をTLS 1.3 PQCで保護します。④OIDC側でも**JWKSに未知の鍵が混ざっても落ちないRPライブラリか**を確認しておきます（[2026年PQC議論の地図](pqc-discussion-map-2026-12-17.md)） | JOSE KEM / 複合ドラフトのRFC化、利用IdP・SPのPQC対応リリース |
| **XML署名・暗号化（XMLDSIG / XMLENC / XAdES / WS-Security等のAPI・申請電文）** | **リプレース時に乗り換える** | Web・JSON系なら**JWS / SD-JWT（JOSE）**、サイズ効率・バイナリ・組み込み重視なら**CBOR / COSE**（ともにML-DSA署名はRFC 9964完了）、ファイル・公文書・メール系なら**CMS**（RFC 9882等完了） | ①独自XMLアルゴリズムURIに手を出さない。②次期更改のIF設計からXMLDSIG / XMLENCを外す方針を決めます。③特にXML EncryptionはKEMの載せ方が未設計のままHNDLリスクがあるため、現行電文はTLS 1.3 PQCやPQC対応VPNで伝送路を保護します | W3C（strategy issue #484）やIETFでの担い手割当（別規格への更改を基本線にします） |
| **デジタル身分証・属性証明（XML系や独自証明書）** | **器を移しつつプロファイル待ち** | **SD-JWT VC（JOSE）** または **CBOR / COSEベースのISO mdoc（ISO/IEC 18013-5）** | XMLの担い手不在から脱却し、JOSE / COSE基盤の新しい器へ寄せます。ただし下述の「プロファイル・スイート制約」を踏まえ、後から暗号スイートを差し替えられる構成で導入します | HAIP / EUDI次版でのPQCプロファイル採用、ISO/IEC 18013-5へのPQCスイート追加 |
| **公開WebのTLS証明書（RSA / ECDSA）** | **待ってよい（自動化が先）** | **[MTC](term-mtc.md)** または ML-DSA証明書（2027年以降段階展開） | Step 1のTLS 1.3鍵交換を先行し、ACME等による証明書更新の自動化と短命化で差し替え耐性を整えます | PLANTS WG（MTC）のIESG承認、主要ブラウザとCAの提供開始（[AWS進捗記事](aws-pqc-migration-2026-12-17.md)等） |
| **WebAuthn / FIDO（パスキー・認証器）** | **待ってよい（運用設計が先）** | ML-DSA対応の次期CTAP / WebAuthn | 独自拡張を避け、複数パスキー登録・再登録・アカウント回復手順など「後から鍵を差し替える運用」を先に設計します（[FIDO記事](fido-crypto-agility-2026-12-16.md)） | CTAP次版・WebAuthnにおける古典／PQC共存移行手順の確定 |
| **コンテンツ来歴（C2PA）** | **SDK・信頼リスト待ち** | C2PA 2.5のML-DSA対応SDK・信頼リスト | C2PA 2.5仕様はML-DSAを許容済みですが参照SDK（`c2pa-rs`）や信頼リスト・TSAが未追随のため、検証・署名基盤の更新計画を押さえておきます | `c2pa-rs`等参照SDK・信頼リストのML-DSA対応、TSAのPQC対応 |

### 移行先を選ぶときの2つの補足

- **JOSE（JSON）とCBOR / COSE（バイナリ）の使い分け**: どちらもRFC 9964でML-DSA署名の識別子が確定しており、XML署名・電文からの有力な乗り換え先です。Web APIやSaaS連携・既存のJSON基盤と馴染ませやすいなら **JWS / SD-JWT（JOSE）** を選びます。一方、PQC署名は従来署名よりサイズが大きいため、JSON / Base64符号化による膨張を抑えたいIoT・組み込み・電子チケット・大規模電文では、バイナリ形式の **CBOR / COSE** が有力な選択肢になります。
- **SD-JWT VCとISO mdocの現在地の違い**: どちらもXML系や独自形式から移る先の本流ですが、現時点の制約は異なります（[標準マップ](standards-map.md)）。**SD-JWT VC** はJOSE継承で形式上すでにML-DSA署名が可能ですが、実配備を決めるHAIPとEUDIのプロファイルがES256必須で古典に固定されています。**ISO mdoc（ISO/IEC 18013-5）** はCBOR / COSEベースですが、規格本文にPQC暗号スイートが未定義です。どちらも「今は器を移してエコシステムに合わせ、暗号スイートを後から差し替えられる[暗号アジリティ](term-crypto-agility.md)を残す」前提で進めます。

## 次に確認するページ

- そのまま使える雛形と実例記入（PR証跡付き）：[PQC移行計画の雛形と記入例（PQC移行メモ・soraneSites・soraneDocs・soraneSend・moji）](pqc-migration-plan-template.md)
- 仕様・標準化の最新状態と依存関係：[標準マップ](standards-map.md)
- 個別の疑問への回答：[FAQ](faq.html)
- 一次資料・ガイドライン索引：[関連文書](cms-documents.html)
- このサイト自身での実測・検証記録：[pqc.sorane.devのTLS実測](portal-tls.md)、[SBOM・CBOMと来歴検証](portal-supply-chain.md)

## 未確認事項・今後の拡張

- `ibisOffice`でのCycloneDX CBOM JSONの具体的な取り込み列・再更新時の挙動（今後、技術解説記事として実測手順をまとめる予定）
- Cloudflare以外の主要CDN各社における、エッジ〜オリジン間のPQC鍵交換・認証の対応状況比較
- 2027年初頭に予定されている各国ガイダンスの更新（英NCSCの「後悔しない行動」・サプライヤー質問集・IPsec/PKI指針、米FAR調達規則案の公表内容など）の反映

## 更新履歴

- 2026年12月20日：[PQC移行計画の雛形と記入例](pqc-migration-plan-template.md)への導線を追加。
- 2026年12月20日：Step 3を「待つ領域（PDF/PAdES、公開Web証明書、FIDO、C2PA）」と「別規格へ乗り換える領域（XML系 → OIDC/JOSE、CBOR/COSE、CMS/PDF、SD-JWT VC / ISO mdoc）」の2分類で再構成し、移行パス一覧Mermaid図・形式別早見表・JOSE/COSEおよびSD-JWT VC/mdocの補足解説を追加。
- 2026年12月20日：Step 2に目標期限×リプレース時期の4レーンと3層棚卸しへの分岐を俯瞰するMermaid図を追加。`ibisOffice`のライセンス記載を一次資料（`COMMERCIAL-LICENSE.md`）に基づき、AGPL-3.0-onlyでの評価・利用条件と商用ライセンスの位置づけを明確化。
- 2026年12月19日：リプレース時期を軸にした4レーンのトリアージと4つの判断観点を追加し、見通しが立たない領域（XML/SAML、公開Web証明書/MTC、FIDO・身分証、PDF/C2PA）の回避策・再開トリガー表を新設。ツール一覧表から特定サイト固有のジェネレーター表記を整理。
- 2026年12月19日：初版公開。各国ガイダンスの比較、TLS 1.3移行におけるCDN活用と注意点、SBOM・CBOMの対象選定、ibisOfficeを含む整備・閲覧ツールを整理。
