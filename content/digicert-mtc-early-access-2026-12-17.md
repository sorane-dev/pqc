---
type: article
title: "DigiCert、Merkle Tree Certificatesの早期アクセスを開始：試験用証明書で相互運用を確かめ、一般提供は2027年半ば見込み"
description: "DigiCertは2026年12月17日、Merkle Tree Certificates（MTC）の早期アクセス申込を開始しました。発行されるのはChromeの量子耐性ルートプログラムのテストストアで認められる試験用証明書のみで、本番利用はできません。一般提供はルートストア側の判断に依存し、2027年半ばが現在の見通しとされています。"
timestamp: '2026-12-17'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [pki, tls, migration]
sources:
  - resource: "https://www.digicert.com/blog/how-to-prepare-for-merkle-tree-certificates"
    title: "DigiCert公式ブログ「How to prepare for Merkle Tree Certificates」（2026年12月17日）"
  - resource: "https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/history/"
    title: "IETF Datatracker「History for draft-ietf-plants-merkle-tree-certs-09」"
---

DigiCertは2026年12月17日、[Merkle Tree Certificates（MTC）](term-mtc.md)の早期アクセス申込を開始しました。2026年12月時点で公的に信頼される耐量子CAはまだ存在せず、今回発行される証明書も試験専用です。Chromeの量子耐性ルートプログラムのテストストアで認められ、対応版のChrome Canaryが必要で、本番のWebサイト認証には使えません。

## 試験で確かめるのは証明書の形への対応

早期アクセスの目的は、クライアント、サーバー、証明書の自動化が新しい証明書の形を扱えるかどうかを確かめることです。DigiCertは公開TLSから始め、オープンソースのTrustCore SDKには2027年1月までにMTCのサーバー・クライアント両対応を入れるとしています。一般提供の時期は自社では決められず、ルートストアプログラムの判断に依存するため、現在の信号では2027年半ばという見通しにとどまります。MTCの形式自体もIETF PLANTSワーキンググループで標準化の途上であり、draft-ietf-plants-merkle-tree-certs-09は2026年12月11日にワーキンググループ・ラストコールに入った段階です。

あわせてDigiCertは、古典証明書の当面の既定としてECDSA P-384とRSA 3072への移行を勧めています。Chromeが2027年3月15日からP-256のCA鍵を含む証明書チェーンを遮断する計画についても、対象は自サイトの証明書の鍵ではなくチェーン内のCA鍵である点を改めて注意しています。

## 「発行できる」と「信頼される」の間

MTCは、大きな耐量子署名を証明書チェーンにそのまま載せる代わりに、Merkle木への所属証明で置き換えることでTLSハンドシェイクの肥大を抑える設計です。今回の早期アクセスは、その設計が仕様とブラウザ側の信頼プログラムの両方でまだ確定していない段階で、CA側が先に発行と相互運用試験の場を用意したものと位置づけられます。DigiCert自身も2027年末までに自社サービスとWebサイトをMTC対応にするとしていますが、本番証明書の発行時期は標準化とルートストアの両方がそろうまで確定しません。移行の実務としては、証明書の棚卸しと自動化が新しい証明書形式を受け入れられるかの確認が、一般提供を待たずに進められる作業になります。
