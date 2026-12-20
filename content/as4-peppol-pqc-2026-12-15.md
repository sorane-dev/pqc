---
type: article
title: "TLSが先、メッセージ層は「エコシステム待ち」：AS4／PeppolのPQC移行と欧州の二段階作戦"
description: "欧州委員会eDeliveryは2026年12月15日、AS4のPQC移行を二段階で進めると公表しました。TLS 1.3ハイブリッド鍵交換を2027年1月末採択見込みで先行させ、WS-Securityによるメッセージ層は標準・CA・ライブラリの整備待ちです。Peppol現行プロファイルはRSA系のままで、日本の電子インボイスにも同じ段差が残ります。"
timestamp: '2026-12-15'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [technical-guides, eu, japan, migration, standards, messaging, signatures]
sources:
  - resource: "https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/blog/2026/12/15/1009058331/First%2BSteps%2BTowards%2BPost-Quantum%2BeDelivery"
    title: "欧州委員会eDelivery「First Steps Towards Post-Quantum eDelivery」（2026年12月15日）"
  - resource: "https://ec.europa.eu/digital-building-blocks/sites/spaces/EDELGOV/pages/1009058362/Public+consultation+on+the+eDelivery+AS4%C2%A0profile+versions+1.17+2.1"
    title: "欧州委員会eDelivery AS4プロファイル1.17／2.1公開協議（2026年12月17日開始）"
  - resource: "https://docs.peppol.eu/edelivery/as4/specification/"
    title: "OpenPeppol Peppol AS4 Profile仕様"
  - resource: "https://docs.peppol.eu/edelivery/"
    title: "OpenPeppol eDelivery仕様一覧"
  - resource: "https://datatracker.ietf.org/doc/draft-eastlake-rfc9231bis-xmlsec-uris/"
    title: "IETF draft-eastlake-rfc9231bis-xmlsec-uris（個人ドラフト）"
  - resource: "https://github.com/w3c/strategy/issues/484"
    title: "W3C strategy issue #484「Post Quantum Cryptography for XML Signature and XML Encryption Suites」"
  - resource: "https://digital-strategy.ec.europa.eu/en/policies/post-quantum-cryptography"
    title: "欧州委員会「Post-quantum cryptography」政策ページ"
  - resource: "https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en"
    title: "欧州委員会「VAT in the Digital Age（ViDA）」"
  - resource: "https://www.digital.go.jp/policies/electronic_invoice"
    title: "デジタル庁「電子インボイス」JP PINT"
  - resource: "https://www.eipa.jp/about-us"
    title: "デジタルインボイス推進協議会「協議会について」"
---

## 二段階宣言：できる層から、できない層は育てながら

欧州委員会のeDeliveryチームは2026年12月15日、「First Steps Towards Post-Quantum eDelivery」と題する記事で、AS4のPQC移行を二段階で進める方針を公表しました。第一段階はトランスポート層です。eDelivery AS4プロファイルを更新し、TLS 1.3とハイブリッド鍵交換（X25519MLKEM768）を要求する。公開協議は12月17日に始まり、2027年1月末までの採択が見込まれています。理由は[HNDL](term-hndl.md)対策で、道具が既にある層から守るという順序です。ただし協議ページの文言は「サポートを実装に要求し、使用を推奨」であり、ブログの「要求する」より弱い表現になっています。最終的な強さは採択結果の確認が必要です。

第二段階がメッセージ層です。WS-SecurityによるXML SignatureとXML Encryptionは「まだ準備のできていないエコシステムに依存している」ため、エコシステム自体を育てながら、並行してプロファイル側の定義を進める、というのが欧州委員会の説明です。移行措置として、eDelivery PKI Serviceの利用者には、PQC証明書が使えるようになるまでRSA 4096ビット証明書への更新が案内されます。

この二段階は、[標準化マップ](standards-map.md)でXML Signature／Encryptionを「担い手不在のボトルネック」と評価した構図の、実配備側からの裏付けです。しかもAS4は、電子インボイスのPeppolが土台にしているため、日本にも直接関係します。

## AS4とPeppol：二層の暗号、現行はRSA系

AS4はOASIS ebMS 3.0の適合性プロファイルで、欧州委員会eDelivery AS4プロファイルがそれを絞り込み、Peppol AS4 Profileがさらにその上に乗ります。Peppol現行版はv2.0.3（2024年4月22日から有効）で、基礎はeDelivery AS4 1.14です。

セキュリティは二層構造です。トランスポート層はTLS（Peppolではポート443必須、Peppol PKI証明書必須）で、メッセージ層はWS-Security 1.1.1による署名してから暗号化する方式です。eDelivery AS4 1.15で確認した必須アルゴリズムは、署名がRSA-SHA256、コンテンツ暗号化がAES-128-GCM、鍵輸送がRSA-OAEPです。つまり現行Peppolのメッセージ層は、署名も鍵輸送もRSAに固定されています。

注意が要るのは版の段差です。欧州委員会eDelivery AS4 2.0は2024年12月に採択され、署名Ed25519、鍵交換X25519へとRSAから楕円曲線へ移りましたが、1.xとはプロトコルレベルで非互換であり、Peppolが2.0へ移行したという一次資料は確認できません。今回のTLSハイブリッド要件も、協議対象は1.17と2.1の両ドラフトです。Peppol側がいつ、どう取り込むかは未確認です。OpenPeppol自身のPQCロードマップについても、一次資料では確認できませんでした。

## メッセージ層が待っているもの

「エコシステムができていない」の内訳は、欧州委員会自身が三つ挙げています。

第一に標準です。XML Security用の[ML-DSA](term-ml-dsa.md)、[ML-KEM](term-ml-kem.md)、ハイブリッドKEMであるX-Wingのアルゴリズム識別子は、IETF個人ドラフトdraft-eastlake-rfc9231bis-xmlsec-urisに定義されていますが、まだRFCではありません。最新版は2026年12月18日投稿の-12で、WG採択は確認できず、個人提出のままです。W3CのXML Security WGは2016年末に閉鎖され、strategy issue #484で追跡が続いていますが、担当WGの再設立は議論段階です。

第二に証明書です。X.509向け複合ML-DSAは2026年11月にRFC 10073として標準化されたばかりで、CAのハイブリッド／複合発行やフルチェーンPQCの製品対応はまだない、と欧州委員会は述べています。

第三にライブラリです。Apache Santuario Javaには純粋なML-DSAとML-KEMの基本対応が2026年12月10〜11日にマージされましたが、未リリースであり、ハイブリッド／複合方式は未対応です。欧州委員会は、EdDSAのときと同様、オープンソースライブラリへのコード貢献を検討するとしています。xmlsec1は実験的なML-DSA／SLH-DSA／ML-KEMをリリース済みですが、デフォルト無効です。

さらに、実装同士の相互接続性にも未決点があります。ML-KEMは鍵輸送でも鍵合意でもないため、XML EncryptionのEncryptedKeyにどう載せるかで方式が割れています。ドラフトはEncryptionMethodに直接置く形、SantuarioはGeneric Hybrid Cipher構造、xmlsec1は共有秘密をKDFなしで直接使う形です。ドラフト著者自身が2026年12月18日に「残る大きな問題」と明言しており、ワイヤ形式は未確定です。署名側も、SignatureContext要素の扱いでドラフトと実装に不一致があります。

プロファイル側で定義中の論点は、二重署名（古典＋PQC）の検証条件（どちらか一方か両方必須か）と、X-Wing等のハイブリッド鍵カプセル化をXML Encryptionで使う方法です。どちらも、識別子とライブラリが揃って初めて相互運用試験に進めます。

## 欧州の期限と義務化の衝突

欧州のPQC期限は、現時点では法的拘束力のある一律期限ではありません。2024年4月の欧州委員会勧告を受け、NIS Cooperation Groupのロードマップ（2025年6月採択）が、2026年末までに移行開始、高リスク用途は遅くとも2030年末まで、という目安を示しています。NIS2指令は暗号方針の策定を求めますが、アルゴリズム名やPQC期限は本文にありません。電子インボイス事業者自体もNIS2の業種として明示されておらず、波及は公共行政・デジタルインフラ・サプライチェーン経由です。

一方、電子インボイスの義務化は先に進みます。ViDAでは2030年7月1日から越境B2Bのデジタル報告がe-invoicing基盤で始まります。ベルギー、フランス、ドイツでも国内義務化が2026〜2028年にかけて進みます。高リスク用途のPQC移行目安2030年末と、越境e-invoicing開始2030年が同じ年に重なるのに、伝送層AS4のメッセージ層PQC仕様は未定、という時間差がギャップの核です。税務データは長期保存が前提であり、署名の長期検証と暗号化データの機密性の双方が問題になります。

署名標準の側は先行しています。ETSI TS 119 312ではML-DSA等が推奨入りしたとされますが、AS4のWS-Security署名はeIDASの適格署名・AdESとは別系統です。AdESのPQC対応が進んでも、AS4プロファイル側で識別子、証明書、SMPメタデータ、相互運用試験が整わなければ、Peppol／eDeliveryのメッセージ層はPQC化しません。

## 日本への含意

日本では、デジタル庁が2021年9月からOpenPeppolメンバー（Japan Peppol Authority）として活動し、JP PINTを管理しています。直近では2026年12月14日にJP PINT Ver.1.2.0が公表されました。デジタル庁の認定事業者一覧（2026年11月27日更新）を数えると43社、うち日本事業者は10社です。これは一覧からの集計であり、公式統計ではありません。国内の流通量を示す一次資料も確認できませんでした。

含意は三つあります。第一に、TLS層のハイブリッド化が進んでも、メッセージ層のRSA署名とRSA-OAEP鍵輸送は残ります。Access Point間の通信はTLSで守られても、署名の否認防止とペイロード暗号化の鍵輸送は古典のままです。移行計画では、この二層を分けて棚卸しする必要があります。

第二に、移行の主導権は日本側にありません。識別子のRFC化、CAの複合発行、ライブラリのハイブリッド対応、eDeliveryプロファイルの定義、OpenPeppolの取り込み、という順序のどこかで止まれば、日本の事業者は待つしかありません。逆に言えば、見るべき信号は明確です。ドラフトのRFC化、SantuarioのPQC対応版リリース、eDelivery AS4のメッセージ層ドラフト、OpenPeppolの公式声明です。

第三に、調達と契約の問いが先に来ます。欧州ではANSSIが2027年から製品qualificationへのPQC組み込みを義務付ける方針を示し、BSIは古典鍵合意の単独使用を2031年末までとする勧告を出しています。AS4製品にPQC対応版が存在しない間は、「対応製品がないため例外＋移行計画」という運用になり得ます。日本の事業者にとっても、ベンダーに聞くべきは「PQC対応か」ではなく、[暗号アジリティ](term-crypto-agility.md)、すなわちアルゴリズム切替の設計と、識別子・ライブラリが揃ったときの更新経路です。

## 見通し

| 層 | 現状 | 次の節目 |
|---|---|---|
| TLS鍵交換 | 協議中（1.17／2.1ドラフト） | 2027年1月末採択見込み、要件の強さ確認 |
| XML識別子 | 個人ドラフト-12 | RFC化の進路（WG採択か個人提出か） |
| ライブラリ | Santuarioマージ済み・未リリース、xmlsec1実験的 | PQC対応版リリース、ハイブリッド対応 |
| 証明書 | 複合ML-DSA標準化直後 | CAの複合発行・フルチェーン対応 |
| AS4プロファイル | 二重署名・X-Wing利用を定義中 | メッセージ層ドラフトと相互運用試験 |
| Peppol | 現行v2.0.3、PQC一次資料なし | OpenPeppolの公式方針 |

AS4のPQC移行は、方式の発明ではなく、識別子、証明書、ライブラリ、プロファイル、相互運用試験という部品の整列待ちです。欧州委員会が「エコシステム自体を育てる」と言い切ったことは、逆に言えば、整列が終わるまで期限を切れないという宣言でもあります。電子インボイスの義務化が先行する以上、この段差はしばらく運用で吸収することになります。
