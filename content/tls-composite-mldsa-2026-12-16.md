---
type: article
title: "TLS複合ML-DSAは「標準化が先か、配備が先か」：WGラストコールで割れる賛否"
description: "ML-DSAと古典署名を組み合わせる複合署名をTLS 1.3で使う案が、IETF TLS WGのラストコール（12月18日締切）にかかっています。議論の焦点は仕様の細部ではなく、そもそも今標準化すべきかどうかです。"
timestamp: '2026-12-16'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: ["技術解説", tls, pki]
sources:
  - resource: https://datatracker.ietf.org/doc/draft-ietf-tls-composite-mldsa/
    title: "IETF Datatracker「draft-ietf-tls-composite-mldsa」"
  - resource: https://mailarchive.ietf.org/arch/msg/tls/vERk8CzznzEOhS1B1kRXruC2W34/
    title: "TLSメーリングリスト「WG Last Call: draft-ietf-tls-composite-mldsa-00」スレッド"
---

## 何を標準化しようとしているのか

draft-ietf-tls-composite-mldsa-00は、[ML-DSA](term-ml-dsa.md)とRSA（PKCS#1 v1.5／PSS）、ECDSA、Ed25519、Ed448を組み合わせた[複合署名](term-composite-ml-dsa.md)を、TLS 1.3の認証と証明書で使う方法を定める案です。狙いはヘッジです。ML-DSA自体やその実装に致命的な問題が見つかっても、古典側が残れば偽造はできず、逆も同じです。

コードポイントは既に割り当てられています。つまり、複合証明書を使いたい実装は、この文書がRFCになるのを待たずに配備できます。ラストコールで問われているのは、配備の可否ではなく、Standards TrackのRFCとして出版するかどうかです。

## 反対論：運用経験の前に方式を増やすな

反対の軸は3つあります。

第一に時期です。Rosomakho氏は、単体ML-DSAと[MTC](term-mtc.md)の運用経験を得る前に複合方式を標準化すると、相互運用の問題とエコシステムの分断を招きかねないと主張しています。顧客の間では既に「単体に移行すべきか複合にすべきか」の混乱が生じているという指摘もあります。

第二に相互運用性です。証明書は鍵交換と違い、接続時にネゴシエーションで落としどころを探れません。任意の複合方式が増えるほど、相手が検証できる組み合わせに当たる確率は下がります。Mattsson氏とThomson氏は「コードポイントの登録だけして文書は出版しない」が従来の合意だったはずだとし、その線に戻すべきだと主張しています。

第三に安全性の格下げです。複合構成は、ML-DSA単体が持つ強い偽造困難性（SUF-CMA）をそのままでは満たしません。著者側は、CertificateVerifyが接続ごとのトランスクリプトに署名する以上、第二の署名が得られても他の接続の認証には使えず、実害はないと反論しています。また、ドイツBSIが複合方式を推奨しているという文書内の引用自体にも疑問が呈されています。

## 推進論：需要は既にある

著者のReddy氏は実装者の需要を挙げています。Windowsは複合ML-DSAに対応済みで、Appleも関心を示し、EntrustやKeyfactorといったCAも対応し、OpenSSLも対応を追跡しているというものです。鍵交換のハイブリッド化が先行したのと同様、認証側でも移行期の保険を求める声がある、という構図です。

手続き面では、Standards Trackとして進める合意がWGで明示的に取られていたのかという問いも出ています。議長は、このラストコールを通過しなければ出版には進めないと整理しています。

## 実務への含意

証明書のPQC移行を計画する側にとって、この議論は「複合か単体か」という選択の前提条件を左右します。RFC化されれば複合は公式の選択肢として調達要件や製品ロードマップに載りやすくなります。逆にコードポイントのみで止まれば、複合は「使えるが標準ではない」位置づけのまま、単体ML-DSAとMTCの配備経験が判断材料として積み上がるのを待つ形になります。

ラストコールは12月18日に締め切られます。結果が出たら本記事に追記します。
