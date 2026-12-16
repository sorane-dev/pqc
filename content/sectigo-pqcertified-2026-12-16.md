---
type: article
title: "Sectigo、PQC証明書の早期アクセスとベンダー対応状況レジストリPQCertifiedを開始"
description: "証明書ライフサイクル管理のSectigoは2026年12月16日、Merkle Tree Certificatesや私的ML-DSA証明書の早期アクセス、無料の証明書透明性ログ検索ツール、ベンダーのPQC対応状況を共有する公開レジストリPQCertifiedを発表しました。"
timestamp: '2026-12-16'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [pki, migration, operations]
sources:
  - resource: "https://www.sectigo.com/resource-library/sectigo-helps-accelerate-pqc-readiness-for-all"
    title: "Sectigo発表（2026年12月16日）"
---

## 早期アクセスと無料ツール

Sectigoは2026年12月16日、既存顧客向けに耐量子証明書技術の早期アクセスを開くと発表しました。公開Webでの耐量子認証を実用化するための提案形式である[Merkle Tree Certificates](term-mtc.md)（MTC）は、Google Chromeの承認を条件に2027年2月の一般提供を目標としています。あわせて、PQC証明書とアルゴリズムを本番導入前に試すサンドボックス「Sectigo PQC Labs」、同社の証明書管理基盤で私的な[ML-DSA](term-ml-dsa.md)証明書を試験する機能、MicrosoftのPQCパイロットを通じたDV証明書の相互運用性評価への参加が案内されています。

顧客以外にも無料で公開されるものとして、ドメインについて[証明書透明性](term-certificate-transparency.md)ログに発行された証明書を探すcrt.ninjaなどが挙げられています。SectigoのIan Hassard氏は、本番で使える公開PQC証明書を今すぐあらゆる場所に入れる段階ではないとしつつ、保有資産の把握、変更の自動化、新アルゴリズムの試験は今始めるべきだと述べています。

## サプライチェーンの対応状況を共有するレジストリ

今回の発表で目新しいのは、PQCertified.orgの公開です。Sectigoが自社の技術依存を把握するために作ったものを、無料の非商用資源として業界に開くもので、ベンダーは顧客向け接続、バックエンド基盤、サプライヤーにわたるPQC対応状況を根拠付きで共有できます。利用側は依存するベンダーに参加を促し、進捗を追えます。

証明書そのものの移行は、認証局だけでなく、証明書を使う製品、検証側、委託先まで含めた依存関係の把握が前提になります。[暗号棚卸し](term-cryptographic-inventory.md)を自組織の内側で閉じず、サプライチェーン側の申告と突き合わせる場として機能するかが、PQCertifiedの実効性を決めます。なお、Sectigoは当面の強い古典暗号としてRSA 4096とECC P-384の中間CAも本番提供しているとしており、これはP-256 CA鍵の証明書チェーンを2027年3月15日から信頼しないChromeの方針への備えと位置付けられています。P-384への移行は耐量子化そのものではない点に注意が必要です。
