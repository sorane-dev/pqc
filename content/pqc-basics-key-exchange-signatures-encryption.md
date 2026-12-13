---
type: article
title: "量子計算機で何が破られるのか：鍵交換・電子署名・暗号化の違い"
description: 量子計算機の影響を鍵交換・電子署名・暗号化に分けて考え、NISTの正式標準と選定・審査中の方式の違いを整理します。
timestamp: '2026-12-14T00:03:45+09:00'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: 公開資料とこのサイトのTLS測定記事をもとにAIが執筆し、編集者が確認しました。
tags: [technical-guides, standards, nist, key-exchange, signatures]
sources:
  - resource: https://pqc.sorane.dev/portal-tls.html
    title: "このサイトのTLS測定"
  - resource: https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography
    title: "NISTのPQC入門"
  - resource: https://csrc.nist.gov/Projects/post-quantum-cryptography/faqs
    title: "NISTのFAQ：量子計算とAES"
  - resource: https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization
    title: "NISTの標準化状況"
  - resource: https://csrc.nist.gov/News/2026/nist-advances-9-candidates-to-the-3rd-round-of-pqc
    title: "NISTの第3ラウンド発表"
  - resource: https://csrc.nist.gov/pubs/ir/8413/upd1/final
    title: "NISTの第3ラウンド評価報告"
  - resource: https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption
    title: "NISTのHQC選定理由"
  - resource: https://csrc.nist.gov/projects/pqc-dig-sig
    title: "追加署名公募の背景"
---

このサイトへのHTTPS接続を測ってみると、対応するクライアントでは、量子計算機による攻撃に備えた方式で通信の鍵を作れました。一方、接続先が本当にこのサイトかを確かめる署名には、従来の方式を使っていました。同じ接続の中で、なぜ片方だけ先に移行できるのでしょうか。[このサイトのTLS測定](https://pqc.sorane.dev/portal-tls.html)

## 量子計算機で何が変わるのか

インターネットでは、誰に見せてもよい「公開鍵」と、持ち主だけが知る「秘密鍵」を組み合わせて使います。RSAや楕円曲線暗号（ECC）では、公開されている情報から秘密鍵を求めるのは、現在のコンピューターでは非常に困難です。ところが、十分な規模と精度の量子計算機ができれば、ショアのアルゴリズムと呼ばれる手法で、これらの方式を支える数学の問題を効率よく解けるようになります。

いまの量子計算機で実用のRSAやECCが破られているわけではありません。それでも、今日の暗号化通信を保存しておき、将来、鍵を求められるようになってから中身を読むことは考えられます。これが「今集め、後で解読する」（Harvest Now, Decrypt Later）というリスクです。何年も秘密にしておきたい情報では、量子計算機が完成してから移行しても、すでに保存された通信は守り直せません。[NISTのPQC入門](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography)

## 鍵を作る、相手を確かめる、中身を隠す

HTTPSで書類を送る場面を考えると、暗号には三つの仕事があります。

**鍵交換：通信の両端で共通の秘密を作る。** ブラウザとサーバーは、通信を暗号化する鍵そのものを送り合わずに、同じ鍵を作ります。従来の楕円曲線方式で鍵を作った場合、そのときのやり取りと暗号化された本文を保存されると、将来、通信鍵を求めて中身を読まれるおそれがあります。**ML-KEM**は、相手と共通の秘密を作るための耐量子方式です。KEMはこの仕組みの種類を表す名前で、本文を直接暗号化するものではありません。

**電子署名：相手やデータが本物かを確かめる。** HTTPSでは、ブラウザは署名を使って、接続先が証明書に対応する秘密鍵を持つことを確かめます。ソフトウェア更新や電子文書にも署名が使われます。署名方式が破られると問題になるのは、サイトになりすましたり、偽の更新や文書を本物らしく見せたりできることです。**ML-DSA**は、署名を作り、確かめるための耐量子方式です。文書を長く残すなら、署名方式に加え、いつ何を確かめたかという証拠を保存し、将来も検証できるようにする必要があります。

**暗号化：共通の鍵で本文を読めなくする。** HTTPSでは、本文の暗号化にはAESなどの共通鍵暗号を使います。量子計算機には鍵の総当たりを速める手法（グローバーのアルゴリズム）もありますが、RSAやECCを破るショアの手法とは効き方が違います。AESまで同じ理由で一斉に置き換える話ではありません。ただし、保存ファイルをAESで暗号化していても、その鍵をRSAで包んでファイルと一緒に保管していれば、将来その包みを開けられて本文も読まれ得ます。**データを何で暗号化したかと、その鍵を何で守ったかは、別々に確認します。** [NISTのFAQ：量子計算とAES](https://csrc.nist.gov/Projects/post-quantum-cryptography/faqs)

## NISTの「標準になった」と「選ばれた」はどう違うか

米国のNISTは、鍵を作る方式と署名する方式を分けて評価しています。発表を読むときは、「仕様書が完成した」「標準にする方式が決まった」「次の審査に進んだ」の三つを区別すると分かりやすくなります。2026年12月13日時点では、次のように整理できます。

- **正式標準が出た：3方式。** 2024年に、鍵を作る **ML-KEM**（FIPS 203）と、署名する **ML-DSA**（FIPS 204）、**SLH-DSA**（FIPS 205）の最終仕様が公開されました。別々の会社が同じ仕様書に沿って実装できる段階です。手元のブラウザや製品が対応しているかは、別に確認が必要です。
- **標準にする方式は決まったが、仕様書は開発中：2方式。** 鍵を作る **HQC** と、署名する **FN-DSA**（公募時の名称はFalcon）です。採択まで含めれば「鍵を作る方式が2つ、署名方式が3つ」ですが、この5つすべての最終仕様が出たわけではありません。[NISTの標準化状況](https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization)
- **追加署名の選考中：9候補。** NISTは署名の選択肢を広げるため、別枠の追加公募を進めています。「9方式が第3ラウンドに進んだ」とは、次の審査でも評価を続けるという意味です。採用された数ではなく、最終的にいくつ採用するかも、まだ決まっていません。[NISTの第3ラウンド発表](https://csrc.nist.gov/News/2026/nist-advances-9-candidates-to-the-3rd-round-of-pqc)

## なぜ一つに絞らないのか

一つは、**使う場所によって大事な性能が違う**からです。通信量に余裕がなければ、署名が小さい方式が役に立ちます。署名を大量に受け取るサービスなら、作る速さより確かめる速さが重要なこともあります。たとえばFalconは署名が小さい一方、正しく実装するのが難しい方式です。署名が小さいというだけで、すべての製品に向くとは言えません。[NISTの第3ラウンド評価報告](https://csrc.nist.gov/pubs/ir/8413/upd1/final)

もう一つは、**同じ種類の数学に頼りきらない**ためです。ML-KEMは「格子」という数学の問題を使います。HQCは、通信の誤りを訂正する技術に由来する、別の種類の問題を使います。格子を使う方式に対して将来有力な攻撃が見つかっても、同じ攻撃がそのままHQCに通用するとは限りません。署名でも、ML-DSAとFN-DSAが格子を使う一方、SLH-DSAはハッシュ関数に安全性の根拠を置いています。方式の数だけでなく、安全性を支える根拠が異なることに意味があります。[NISTのHQC選定理由](https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption)、[追加署名公募の背景](https://csrc.nist.gov/projects/pqc-dig-sig)

すべての製品がすべての方式を載せる必要はありません。NISTも、HQCの完成を待たず、すでに正式標準になった方式への移行を進めるよう勧めています。いま使う方式は用途に合わせて選び、必要になったときには別の方式に切り替えられるようにしておく。そこに複数の標準を持つ意味があります。

PQCは、量子計算機による攻撃に備える暗号方式の総称で、ML-DSAはそのうち署名の一方式です。「PQC対応」という説明を見かけたら、**鍵交換、電子署名、本文の暗号化とその鍵の保護のうち、どこが変わったのか**を確かめてみてください。このサイトの測定では、鍵交換にML-KEMを組み合わせ、本文はAESで暗号化し、サーバーの認証署名には従来のECDSAを使っていました。三つを分けて見れば、何が変わり、何の移行が残っているかが分かります。
