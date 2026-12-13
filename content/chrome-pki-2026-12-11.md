---
type: article
title: "Chrome、P-256 CAの信頼停止予定が公開PKIに限られると明記"
description: "3月15日予定の変更はChrome Root Storeに至るチェーンが対象で、端末で信頼したプライベートPKIは対象外。"
timestamp: '2026-12-11'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [pki, tls, operations]
sources:
  - resource: "https://blog.google/security/keeping-https-connections-safe-in-chrome/"
    title: "Chrome Security Teamの12月11日更新"
---

## 2027年3月15日に予定する変更

Chromeは、Chrome Root Storeのルートに至る証明書チェーンで、[ECDSA](term-ecdsa.md) P-256（secp256r1）の鍵を使う認証局（CA）の信頼を停止する予定です。公開サイトの証明書が該当する[中間CA](term-intermediate-ca.md)や[ルートCA](term-root-ca.md)に連なる場合、変更後は利用者に全画面の証明書警告が表示されるとしています。

12月11日の追記で明示された対象範囲は、Chrome Root Storeを信頼の起点とする公開PKIです。端末に独自に信頼させたプライベートPKIのルート・中間CAは、今回の措置の適用範囲から除かれます。公開サイトと社内サービスを同じ組織が運用していても、信頼の起点は接続先ごとに確認できます。

## 発行経路の点検と切り替え

CDN、ロードバランサー、Webサーバーなど、外部向けのTLS終端から実際に配信している証明書チェーンを確認します。点検対象はサーバー証明書に加え、発行した中間CAと最終的なルートCAの公開鍵です。複数のCAチェーンを配信する場合も、それぞれ確認します。

対象のCA鍵が見つかった場合は、認証局やホスティング事業者に代替チェーンの発行を依頼します。切り替え後は、更新したサーバーから配信されるチェーンをChromeで確認し、自動更新で旧経路を選ばないことも点検します。

## 耐量子認証への計画

Googleは、通信の鍵交換にはX25519MLKEM768を推奨し、公開Webの認証にはMerkle Tree Certificates（[MTC](term-mtc.md)）の採用へ向けて認証局と試験を進めています。CAの切り替え期限と、耐量子の鍵交換・認証の展開予定を個別に移行計画へ記録すると、当面の接続維持と今後の方式更新を追えます。
