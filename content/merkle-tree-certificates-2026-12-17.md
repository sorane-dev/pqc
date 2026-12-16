---
type: article
title: Merkle Tree Certificates——署名を送らず、所属証明を送る
description: 公的Web PKIの耐量子移行は、ML-DSA証明書チェーンではなくMerkle Tree Certificates（MTC）が本命になりました。Merkle Treeの基礎、P2PとBitcoinでの使われ方、WGラストコールの現在地、eIDASとの対比を整理します。
timestamp: '2026-12-17'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約と論評です。
tags: [technical-guides, pki, standards, operations]
sources:
  - resource: https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/
    title: draft-ietf-plants-merkle-tree-certs（IETF PLANTS WG）
  - resource: https://mailarchive.ietf.org/arch/msg/plants/vVy45SBYJirbBRgf3ewPrNR8Vmo/
    title: PLANTS WG Last Call告知（2027年1月18日締切）
  - resource: https://googlechrome.github.io/chromerootprogram/cqrp/policy/
    title: Chrome Quantum-resistant Root Program Policy v1.0.0
---

## Merkle Treeとは

Merkle Treeは、データの集合をハッシュで二分木に畳み込む構造です。葉に各データのハッシュ、親に子のハッシュの連結ハッシュを置き、最上位のルートハッシュ1個が集合全体へのコミットメントになります。あるデータが集合に含まれることは、葉からルートまでの兄弟ハッシュ列（inclusion proof、所属証明）で示せます。証明の大きさは集合の対数で、40億件でも32個のハッシュです。データを改竄するとルートが変わるため、ルートだけ信頼できれば個々のデータを信頼できます。

この構造は、信頼できない相手から部分的に受け取る場面で使われてきました。P2Pファイル共有では、ファイルをチャンクに分け、チャンクごとのハッシュを木にまとめ、ルートだけをメタデータで配ります。ピアから受け取ったチャンクは証明で検証でき、壊れたチャンクや偽のチャンクをその場で捨てられます。Bitcoinでは、ブロック内の全トランザクションをMerkle Treeにまとめ、ルートをブロックヘッダに入れます。軽量クライアント（SPV）はヘッダ列だけを持ち、自分の取引の所属証明で「ブロックに入っている」ことを確認できます。全データを持たずに所属だけ証明する、という使い方がここで定着しました。証明書の世界ではCertificate Transparency（CT）が同じ構造を追記専用ログに使っています。

## なぜPQC証明書で必要とされるのか

問題は署名の大きさです。ECDSA P-256の署名は64バイト、ML-DSA-44は2,420バイト、ML-DSA-65は3,309バイトです。TLSハンドシェイクでは、リーフ証明書の署名、中間CAの署名、CTのSCT2個、CertificateVerifyと、署名が何個も並びます。ML-DSA-44に置き換えると、CT署名2個と証明書署名だけで7,260バイト、ML-DSA-65では9,927バイトが、毎接続の冒頭に乗ります。鍵交換（ML-KEM）は約2KB増で済みましたが、認証側は桁が違います。

Merkle Tree Certificates（MTC）の発想は、証明書1枚ごとに大きな署名を付けるのをやめることです。CAは発行する証明書を自分の発行ログ（Merkle Tree）に入れ、木のチェックポイントにだけ署名します。サーバが送るのは所属証明で、検証側はチェックポイントへの共同署名（コサイン）で確認します。CTが「発行後にログへ」だったのに対し、MTCは「ログに入ることが発行そのもの」で、SCTが不要になります。

証明書は2種類あります。standalone型はコサイン署名付きで単独検証できますが、所属証明約384バイトにML-DSA-44のコサイン2個が乗れば約5.2KBで、「数百バイト」ではありません。landmark-relative型は、ブラウザが事前に同期済みのlandmark（定期的に固定される部分木）への証明だけで署名ゼロ、736バイト程度です。ただし次のlandmarkが配られるまで使えず、同期済みクライアントでしか効きません。つまりMTCのサイズ優位は「同期済みクライアントが大多数」という前提に依存し、フォールバック経路は依然KB級です。サーバは両方を持ち、クライアントの対応に応じて出し分ける想定です。

## Last Callの現在地

対象はdraft-ietf-plants-merkle-tree-certs-09（2026年12月2日）で、PLANTS WG（PKI, Logs, And Tree Signatures）のWG Last Callが2027年1月18日まで、年末年始のため延長されています。著者はGoogle、Apple、Cloudflare、Geomysの面々です。WG Last CallはWGとして完成とみなす前の最終レビューで、この後にIESG評価、RFC化へ進みます。ただし設計を支持しつつ「-09はまだreadyでない」とするレビューが入り、CAフリーズとコサイナー引退、木構築のアジリティ、コサインのプロファイル等がblocking issueとして挙がっています。関門に入ったが、細部はまだ動く段階です。OIDは正式割当済みで、2027年の配備が目標とされています。

## 公的Web PKIでは従来型の道が閉じた

決定的なのはChromeの方針です。Chrome Quantum-resistant Root Program Policy v1.0.0（2026年12月4日確定）は、耐量子暗号を含む従来型X.509証明書をChrome Root Storeに追加しないと明記し、新しいQuantum-resistant Root StoreはMTC CAのみで構成されます。私的PKIではChrome 150からML-DSA X.509が使えますが、公的Web PKIとは別の話です。時期はPhase 2（公開ブートストラップ）が2027年Q1、Phase 3（追加CA受入と新ルートストア本格化）が2027年Q3の計画です。Mozillaも2027年Q1のMTC対応目標を表明し、Let's Encryptは2027年2月初旬の一般提供を目標としています。いずれも目標であり確約ではありません。

TLS複合ML-DSA案への反対意見が「MTCの運用経験を待て」と言ったのはこのためです。MTCが本命なら、X.509チェーンに複合署名を足す投資は二重になる、という判断が背後にあります。

## eIDASとの対比：レーンで結論が逆になる

同じPQC署名でも、レーンが違えば結論は逆になります。欧州のトラストサービスでは、ETSI TS 119 312 V2.1.1がML-DSA入りX.509証明書を推奨方式に入れ、RSA-2048の新規発行を2026年末で止めました。署名文書の世界では証明書は長期保存され、検証はオフラインでも行われるため、ログへの所属証明とlandmark同期を前提にするMTCのモデルはそのままでは効きません。MTCはWeb PKI専用の解です。公的Web PKIでは従来型PQC X.509の道が閉じ、署名・文書の世界ではML-DSA X.509が本線、という二つの移行が並行して進みます。

## 他のソリューションと、学ぶべきこと

代替案としては、そのままML-DSA証明書チェーン（単純だがハンドシェイクが10KB級、私的PKIでは現実解）、複合署名（移行期の保険だがサイズはさらに増える）、署名の小さいPQC方式（Falcon/FN-DSA等、標準化と実装の成熟がML-DSAに遅れる）、証明書圧縮やチェーン短縮（漸進策だが桁は変わらない）があります。MTCはサイズ問題を構造で解きますが、Web PKIの信頼モデルごと変えます。

学ぶべき点は、所属証明とconsistency proof（ログが追記専用である証明）、チェックポイントとコサインの信頼モデル、landmark同期の配布経路（ブラウザ更新チャネルへの依存）と同期が届かないクライアントのフォールバック、失効の設計です。BitcoinのSPVとCTのログが分かれば、MTCはその合流として読めます。
