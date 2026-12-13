---
type: article
title: "Google Cloud、企業向けPQC移行手順と提供機能を整理"
description: "TLSのハイブリッド鍵交換、鍵インポート、認証や署名の切り替えを用途別に説明した。"
timestamp: '2026-12-04'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [tls, pki, operations, cloud, key-exchange]
sources:
  - resource: "https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now"
    title: "Google Cloudの移行ガイド"
---

## クラウド資産と暗号資産を棚卸しする

Google Cloudは、企業が今から取れる移行手順を、暗号の棚卸し、通信の保護、方式を更新しやすくする設計に分けて示しました。Cloud Asset Inventoryでクラウド資源を把握し、Cloud KMSの非対称鍵に関するPQCのインサイトや、ハイブリッド環境の把握に使えるWizも紹介しています。

これらから得た資源識別子、鍵、証明書、方式を、利用するサービスや管理チームと結び付けると、CBOMを移行計画に利用できます。既存のサーバーだけでなく、外部事業者がTLSを終端する経路や、自社のワークロードが呼び出すKMSの利用先も追います。

## TLSではクライアントと終端を確認する

同社は、APIクライアントなどをTLS 1.3とハイブリッド鍵交換X25519MLKEM768に対応させ、Google Cloudのロードバランサーや組織ポリシーも活用するよう案内しています。構成が複数ある場合は、クライアントからTLS終端までと、終端からバックエンドまでで実際に選ばれたグループを個別に確認します。TLSの最小バージョンを引き上げる前には、旧版クライアントが残る経路も点検します。

## 鍵インポートと署名移行を分ける

Cloud KMSの耐量子に対応した鍵インポートは、長く使う鍵の取り込み経路を保護する機能です。取り込んだ鍵で行う署名や暗号処理は、その鍵の種類と利用先に応じて確認します。同社は、SDKやCLIなどの更新に加え、Google Tinkの利用によって署名の変更を普段の鍵ローテーションに近づけることも勧めています。署名を移行する際には、生成側・検証側での鍵形式と更新順序を試験できます。
