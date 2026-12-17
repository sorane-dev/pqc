---
type: reference
title: 標準マップ
profile: sorane-okf/0.3
description: IETF、W3C、FIDO Alliance等のオープンな標準化団体におけるPQC対応状況と、仕様間の依存関係を整理します。
excludeFromList: true
---

オープンな標準化団体で、何が既にPQCに対応し、何がまだかを整理する常設ページです。調査時点は2026年12月16日で、一次資料（各団体の仕様、ドラフト、議事録、公式ページ）で確認できたものを中心に記載します。

## 読み方：3層モデルと状態の語彙

PQC対応は3層で進みます。基盤層はNISTの方式標準（FIPS 203 ML-KEM、FIPS 204 ML-DSA、FIPS 205 SLH-DSAが2024年8月13日に確定、FIPS 206 FN-DSAは策定中）です。汎用コンテナ層はX.509、CMS、JOSE/COSE、XML Signature/Encryption、OpenPGPのように、方式を載せる器の仕様です。応用層はTLS、WebAuthn、OOXML署名、SAML、DNSSECなど、実際に使われるプロトコルと形式です。応用層が進めるかどうかは、依存するコンテナ層の対応でほぼ決まります。

状態は4区分で統一します。**完了**はRFC・勧告・標準として発行済み、**進行中**はWGドラフトやFPWDなど標準トラック上、**提案段階**は個人ドラフトや非公式提案、**未着手・担い手不在**は担当する場がない、または議論が確認できないものです。表では区分に加えて正式な段階名も書きます。

## 依存グラフ

```mermaid alt="PQC標準化の依存グラフ。基盤のNIST FIPSから、X.509、CMS、JOSE/COSE、OpenPGP、PKCS#11は対応済み、XML Signature/EncryptionとWebCryptoが取り残され、OOXML、ODF、SAML、XAdES、EPUBがXML待ちで止まっている。身分証系ではSD-JWT VCの形式はPQC可能だがHAIPとEUDIのプロファイルが古典固定で切断され、ISO mdocはPQC未対応。C2PAは仕様先行でSDKが未追随。"
flowchart LR
  classDef done fill:#d9ead3,stroke:#38761d,color:#1e4620
  classDef doing fill:#fff2cc,stroke:#bf9000,color:#5c4a00
  classDef proposed fill:#cfe2f3,stroke:#3d85c6,color:#1c3d5a
  classDef blocked fill:#f4cccc,stroke:#cc0000,color:#660000

  subgraph base["基盤層"]
    NIST["NIST FIPS 203/204/205<br/>確定"]:::done
    FN["FIPS 206 FN-DSA<br/>策定中"]:::doing
  end

  subgraph container["汎用コンテナ層"]
    X509["X.509<br/>完了"]:::done
    CMS["CMS<br/>完了"]:::done
    JOSE["JOSE/COSE署名<br/>完了"]:::done
    PGP["OpenPGP<br/>完了"]:::done
    PKCS["PKCS#11 v3.2<br/>完了"]:::done
    XML["XMLDSIG / XMLENC<br/>担い手不在"]:::blocked
    WC["WebCrypto<br/>提案段階"]:::proposed
  end

  subgraph app["応用層"]
    TLS["TLS鍵交換<br/>完了"]:::done
    TLSA["TLS ML-DSA認証<br/>進行中"]:::doing
    PLANTS["PLANTS / MTC<br/>進行中"]:::doing
    PDF["PDF / PAdES<br/>形式化待ち"]:::doing
    WA["WebAuthn / FIDO<br/>移行手順待ち"]:::doing
    OOXML["OOXML/OPC署名<br/>ブロック"]:::blocked
    ODF["ODF署名<br/>ブロック"]:::blocked
    SAML["SAML<br/>ブロック"]:::blocked
    XADES["XAdES<br/>形式は待ち"]:::blocked
    EPUB["EPUB<br/>ブロック"]:::blocked
    SDJWT["SD-JWT VC<br/>形式はPQC可能"]:::doing
    MDOC["ISO mdoc<br/>PQC未対応"]:::blocked
    HAIP["HAIP / EUDI<br/>プロファイルが古典固定"]:::blocked
    C2PA["C2PA<br/>仕様先行・SDK未追随"]:::doing
  end

  NIST --> X509
  NIST --> CMS
  NIST --> JOSE
  NIST --> PGP
  NIST --> PKCS
  NIST --> XML
  NIST --> WC
  X509 --> TLS
  X509 --> TLSA
  X509 --> PLANTS
  CMS --> PDF
  JOSE --> WA
  JOSE --> SDJWT
  JOSE --> MDOC
  SDJWT -.->|HAIPがES256必須で切断| HAIP
  MDOC -.-> HAIP
  JOSE --> C2PA
  X509 --> C2PA
  XML ==> OOXML
  XML ==> ODF
  XML ==> SAML
  XML ==> XADES
  XML ==> EPUB
```

図の色は状態に対応します。緑が完了、黄が進行中、青が提案段階、赤が未着手・ブロックです。

汎用コンテナ層ではX.509、CMS、JOSE/COSE署名、OpenPGPが対応済みで、XML Signature/Encryptionだけが取り残されています。PDFはCMS依存のため、XML系とは別の隘路（SubFilterや検証規則の形式化）を持ちます。

身分証・クレデンシャル系には「形式はPQC可能、プロファイルが古典固定」という二層構造があります。SD-JWT VCの形式はJOSE継承でML-DSA署名が可能ですが、HAIPとEUDIのプロファイルがES256を必須としており、実配備は古典に固定されています。ISO mdocは形式自体にPQC暗号スイートが未定義です。逆にC2PAは仕様がML-DSAを許可済みで、PKI・信頼リスト・SDKが未追随という逆向きの構図です。

## ボトルネック

### 1. XML Security URIに担い手がいない

W3CのXML Security WGは2016年12月31日に閉鎖され、勧告はXML Signature/Encryption 1.1（2013年）のままです。PQCアルゴリズムURIの提案はIETF個人ドラフト（draft-eastlake-rfc9231bis-xmlsec-uris）段階で、W3Cのstrategy issue #484も担当WG未割当のまま開いています。名前空間 `2026/08/xmldsig-more#` はW3Cが割り当てた旨が個人ドラフトに明記されており、名前空間は確保されたが担い手は依然個人ドラフト、という状態です。OOXML署名、ODF署名、SAML、WS-Security、XAdES、EPUBが共通してここで止まっています。独自URIを先に採用すると相互運用性が壊れるため、誰も先に動けない構造です。進めるには、W3CかIETFのいずれかがURI登録の場を引き受ける必要があります。

### 2. XML Encryptionは署名よりさらに遅い

ML-KEMは鍵輸送ではなくKEM（鍵カプセル化）なので、XML EncryptionのEncryptedKeyモデルへの載せ方自体が設計判断になります。SAMLの暗号化アサーション、EPUB、WS-Securityのメッセージ暗号化が該当します。署名は長期保存型でない限り脅威が限定的ですが、暗号化側には今捕捉して将来復号する攻撃が残るため、時間軸はこちらの方が厳しくなります。

### 3. TLSのML-DSA認証と証明書サイズ

TLSのハイブリッド鍵交換はRFC化済みですが、ML-DSAによる認証は単体版と複合版で状態が異なります。単体版はRFC Editor Queueで保留（Stream Hold）中で、理由は一次資料で確認できていません。複合版（draft-ietf-tls-composite-mldsa-00）は12月18日締切のWG Last Call中で、運用経験の前に標準化すると分断を招くという出版時期尚早の反対が出ています。詳しくは解説記事「[TLS複合ML-DSAは『標準化が先か、配備が先か』](tls-composite-mldsa-2026-12-16.md)」を参照してください。証明書サイズ問題への回答であるPLANTS／Merkle Tree CertificatesはWG Last Call入りしたばかりで、相互運用可能な2実装がIESG提出の条件とされています。

### 4. WebAuthn/FIDOの移行手順

COSEのアルゴリズム番号はRFC 9964で確定し、FIDOのサーバー要件ではML-DSAがRecommendedになりました。しかしCTAP本体とRegistryにPQCはなく、同一認証器での古典／PQCクレデンシャルの共存問題が未解決です。複合署名のCOSE値も未割当です。2026年12月14日のFIDO声明は、核心は移行先の算法ではなく暗号アジリティ（差し替え可能性）であり、より強い古典算法への中間ステップも公式の経路として用意すると整理しました。詳しくは記事「[FIDOの核心は移行先ではなく差し替え可能性](fido-crypto-agility-2026-12-16.md)」を参照してください。

### 5. WebCryptoの標準トラック不在

WebCrypto Level 2にPQCは含まれず、WICGの非公式提案「Modern Algorithms」とブラウザ実装が先行しています。実装が事実上の仕様になるリスクと、提案のAPI形状が変わるリスクが同居しています。Verifiable Credentialsの量子耐性暗号スイートはML-DSA-44に加えてSLH-DSA、FALCON、SQIsignも載せ、編集者草案ではML-DSA-65の追加も進んでいますが、実験的で本番使用不可と明記されています。

## 団体別表

### IETF

| 領域 | 状態 | 根拠 |
| --- | --- | --- |
| TLSハイブリッド鍵交換 | 完了（RFC 9954、RFC 10024） | [datatracker](https://datatracker.ietf.org/doc/rfc9954/) |
| TLS ML-KEM単体 | 進行中（WGドラフト、RFC Editor Queue） | [TLS WG文書一覧](https://datatracker.ietf.org/wg/tls/documents/) |
| TLS ML-DSA認証（単体） | 進行中（RFC Editor Queue、Stream Hold） | [TLS WG文書一覧](https://datatracker.ietf.org/wg/tls/documents/) |
| TLS複合ML-DSA認証 | 進行中（WG Last Call、12月18日締切、出版時期尚早の反対あり） | [datatracker](https://datatracker.ietf.org/doc/draft-ietf-tls-composite-mldsa/)、[解説記事](tls-composite-mldsa-2026-12-16.md) |
| X.509 ML-DSA/ML-KEM/SLH-DSA | 完了（RFC 9881、9935、9909） | [LAMPS WG文書一覧](https://datatracker.ietf.org/wg/lamps/documents/) |
| X.509複合署名 | 完了（RFC 10073） | [RFC Editor](https://www.rfc-editor.org/info/rfc10073) |
| CMS ML-DSA/ML-KEM/SLH-DSA/複合 | 完了（RFC 9882、9936、9814、10082） | [LAMPS WG文書一覧](https://datatracker.ietf.org/wg/lamps/documents/) |
| JOSE/COSE ML-DSA署名 | 完了（RFC 9964） | [COSE WG文書一覧](https://datatracker.ietf.org/wg/cose/documents/) |
| JOSE/COSE KEM・複合署名 | 進行中（WGドラフト） | [JOSE WG文書一覧](https://datatracker.ietf.org/wg/jose/documents/) |
| OpenPGP | 完了（RFC 9980） | [OpenPGP WG文書一覧](https://datatracker.ietf.org/wg/openpgp/documents/) |
| SSH ML-KEM鍵交換 | 完了（RFC 10042） | [SSHM WG文書一覧](https://datatracker.ietf.org/wg/sshm/documents/) |
| IKEv2 ML-KEM | 進行中（WGドラフト、RFC Editor Queue） | [datatracker](https://datatracker.ietf.org/doc/draft-ietf-ipsecme-ikev2-mlkem/history/) |
| DNSSEC ML-DSA-44 | 提案段階（個人ドラフト、アルゴリズム18） | [datatracker](https://datatracker.ietf.org/doc/draft-westerbaan-dnssec-mldsa) |
| PLANTS/Merkle Tree Certificates | 進行中（WG Last Call） | [PLANTS WG](https://datatracker.ietf.org/wg/plants/about/) |
| MLS耐量子スイート | 進行中（IESG Evaluation - Defer、テレチャットは2027年1月7日へ延期、DISCUSS残存） | [MLS WG文書一覧](https://datatracker.ietf.org/wg/mls/documents/) |

### W3C

| 領域 | 状態 | 根拠 |
| --- | --- | --- |
| WebCrypto | 提案段階（Level 2にPQCなし、WICG提案） | [WebCrypto Level 2](https://www.w3.org/TR/webcrypto-2/)、[WICG提案](https://wicg.github.io/webcrypto-modern-algos/) |
| XML Signature/Encryption | 未着手・担い手不在（WG解散、URIは個人ドラフト、名前空間2026/08/xmldsig-more#は確保済み） | [XML Security WG](https://www.w3.org/2008/xmlsec/Overview.html)、[strategy issue #484](https://github.com/w3c/strategy/issues/484) |
| VC Data Integrity量子耐性スイート | 進行中（FPWD、ML-DSA-44・SLH-DSA・FALCON・SQIsign、編集者草案でML-DSA-65追加、実験的・本番使用不可） | [W3C TR](https://www.w3.org/TR/vc-di-quantum-resistant-1.0/) |
| WebAuthn | 進行中（Level 3勧告にPQCなし、移行issue未解決） | [WebAuthn Level 3](https://www.w3.org/TR/webauthn-3/)、[issue #2417](https://github.com/w3c/webauthn/issues/2417) |
| DID | 提案段階（did:keyは古典鍵のみ） | [did:key](https://w3c-ccg.github.io/did-key-spec/) |

### FIDO Alliance

| 領域 | 状態 | 根拠 |
| --- | --- | --- |
| ホワイトペーパー | 完了（2024年2月、IETF/W3C依存を明記） | [FIDO Alliance](https://fidoalliance.org/white-paper-addressing-fido-alliances-technologies-in-post-quantum-world/) |
| CTAP本体・Registry | 未着手（CTAP 2.3にPQC言及なし） | [CTAP 2.3](https://fidoalliance.org/specs/fido-v2.3-ps-20260226/fido-client-to-authenticator-protocol-v2.3-ps-20260226.html) |
| Server Requirements | 進行中（ML-DSA Recommended） | [FIDO Server](https://fidoalliance.org/specs/fidoserver/fido-server-v2.3-rd-20260226.html) |
| ハイブリッド署名 | 未着手（FIDO仕様としての規定なし） | [JOSE複合署名ドラフト](https://datatracker.ietf.org/doc/html/draft-ietf-jose-pq-composite-sigs-06) |
| 暗号アジリティ声明 | 進行中（2026年12月14日声明、核心は差し替え可能性、強い古典算法への中間ステップも公式経路） | [FIDO Alliance](https://fidoalliance.org/why-passkeys-remain-essential-as-cryptography-evolves/)、[解説記事](fido-crypto-agility-2026-12-16.md) |

### OASIS・ISO・ETSI・文書形式

| 領域 | 状態 | 根拠 |
| --- | --- | --- |
| PKCS#11 v3.2 | 完了（OASIS Standard、ML-DSA/ML-KEM/SLH-DSA機構） | [OASIS](https://docs.oasis-open.org/pkcs11/pkcs11-spec/v3.2/pkcs11-spec-v3.2.html) |
| KMIP 3.0 | 進行中（Committee Specification Draft） | [OASIS](https://docs.oasis-open.org/kmip/kmip-spec/v3.0/csd02/kmip-spec-v3.0-csd02.pdf) |
| SAML 2.0 | 未着手（XMLDSIG/XMLENC依存） | [OASIS SSTC](https://www.oasis-open.org/committees/security/faq.php) |
| ODF 1.4署名 | 未着手（XMLDSIG＋任意XAdES） | [OASIS](https://docs.oasis-open.org/office/OpenDocument/os/part2-packages/OpenDocument-v1.4-os-part2-packages.pdf) |
| OOXML/OPC署名 | 未着手（URIはW3C勧告またはRFC 6931参照） | [ISO/IEC 29500-2](https://www.iso.org/standard/77818.html)、[ECMA-376](https://ecma-international.org/publications-and-standards/standards/ecma-376/) |
| PDF署名 | 進行中（CMS経由で理論上可能、形式化待ち） | [PDF Association](https://pdfa.org/iso-status) |
| ETSI AdES/eIDAS | 進行中（暗号スイート指針と影響評価が先行） | [EUR-Lex](https://eur-lex.europa.eu/eli/reg_impl/2026/248/oj/eng) |

### 身分証・クレデンシャル

形式とプロファイルで状態が分かれる領域です。SD-JWT VCの形式はJOSE継承のため、RFC 9964により仕様改訂なしにML-DSA署名が可能です。しかし実配備を決めるHAIPとEUDIのプロファイルがES256を必須としており、形式の可能性がプロファイルで切断されています。ISO mdocは形式自体にPQC暗号スイートが未定義です。

| 領域 | 状態 | 根拠 |
| --- | --- | --- |
| SD-JWT本体 | 完了（RFC 9901） | [RFC Editor](https://www.rfc-editor.org/info/rfc9901) |
| SD-JWT VC | 進行中（IESG承認済み、RFC Editorキュー、形式はJOSE継承でML-DSA署名可能） | [datatracker](https://datatracker.ietf.org/doc/draft-ietf-oauth-sd-jwt-vc/) |
| OID4VCI / OID4VP 1.0 | 完了（Final、算法はプロファイル依存） | [OpenID Foundation](https://openid.net/specs/) |
| HAIP 1.0 | 完了（Final、ただしES256必須・応答暗号化ECDH-ES必須で古典固定） | [OpenID Foundation](https://openid.net/specs/) |
| ISO mdoc（18013-5） | 未着手（2021年版、第2版DIS照会中、Issuer署名・デバイス認証・セッション暗号化とも古典のみ、PQCスイート未定義） | [ISO](https://www.iso.org/standard/91081.html) |
| EUDI ARF 3.0.0 | 進行中（HAIP経由でES256が床、PQC義務なし） | [EUDI Wallet ARF](https://eu-digital-identity-wallet.github.io/eudi-doc-architecture-and-reference-framework/latest/) |

### コンテンツ来歴

C2PAは身分証系と逆向きで、仕様が先行しPKI・信頼リスト・SDKが未追随です。長期検証を持つ来歴系はPQC署名の切実さが高く、タイムスタンプ（RFC 3161）への依存も残ります。

| 領域 | 状態 | 根拠 |
| --- | --- | --- |
| C2PA 2.5 | 進行中（2026年10月、クレーム署名許可リストにML-DSA-44/65/87追加、COSE識別子-48/-49/-50、証明書側もRFC 9881のML-DSA許容、非必須、ハイブリッドなし） | [C2PA](https://c2pa.org/specifications/specifications/2.5/specs/C2PA_Specification.html) |
| C2PA参照SDK・信頼リスト | 未着手（c2pa-rsはML-DSA未対応、信頼リストはRSA/ECDSAのみという二次調査） | [c2pa-rs](https://github.com/contentauth/c2pa-rs) |
| ISO/DIS 22144 | 進行中（未発行） | ISOカタログ |

### 暗号アジリティ自体の標準化

暗号アジリティの横断的な交渉標準はありません。設計原則はRFC 7696（BCP 201）、運用指針はNIST CSWP 39-upd1、用語はRFC 9794、ハイブリッド署名の設計分類はRFC 9955に整理されていますが、算法交渉の具体形は各プロトコル依存です。つまり「差し替え可能にしておく」ことは原則として共有されても、差し替えの手順は層ごとに別文書で決まります。

## 未確認事項

- FIPS 206（FN-DSA）の初期公開草案の時期
- TLS ML-DSA認証ドラフトのStream Holdの理由
- ISO/IEC JTC 1/SC 34、Ecma TC45、OASIS各TCでPQCが正式議題かどうか（公開情報では確認できず）
- W3CにPQC専用グループがあるかどうか（網羅確認は未実施）
- QUIC専用のPQC仕様の有無（TLS 1.3経由が前提で、固有仕様は確認できず）
- FIDO認証済みのPQC認証器の有無
- C2PAのタイムスタンプ（TSA）署名に対するPQC規定の有無
- C2PA信頼リストの実態（RSA/ECDSAのみというのは二次調査）
- ISO/IEC DIS 18013-5本文にPQC関連の規定があるかどうか
- HAIP次版にPQC対応が入るかどうか

## 更新履歴

- 2026年12月16日：身分証・クレデンシャル系（SD-JWT VC、mdoc、HAIP、EUDI）とコンテンツ来歴（C2PA）の小表と依存グラフのノードを追加し、暗号アジリティ自体の標準化の注記節を新設。TLS ML-DSA認証行を単体版と複合版に分け、VC量子耐性スイート・XML名前空間・FIDO声明の記述を更新。

- 2026年12月14日：IETF表にMLS耐量子スイートの行を追加。
- 2026年12月14日：依存グラフをMermaid図に差し替え、状態で色分け。
- 2026年12月14日：初版公開。IETF、W3C、FIDO Alliance、OASIS・ISO・ETSIの対応状況と依存グラフ、ボトルネック5点を整理。
