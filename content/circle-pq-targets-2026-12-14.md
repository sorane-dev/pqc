---
type: article
title: "Circle、USDC等の最重要鍵を2027年3月31日までに耐量子化へ：既存ウォレットの所有証明レジストリも開始"
description: "ステーブルコイン発行体のCircleは12月14日、USDC・EURCなど8製品の管理・発行・カストディ用最重要鍵を2027年3月31日までに耐量子化する目標を公表しました。既存ウォレットの所有証明を耐量子方式で記録する公開レジストリも今週中に開始予定です。"
timestamp: '2026-12-14'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [digital-assets, migration]
sources:
  - resource: "https://www.circle.com/blog/circles-post-quantum-readiness-targets"
    title: "Circle公式ブログ「Circle's Post-Quantum Readiness Targets」（2026年12月14日）"
---

Circleは12月14日、[耐量子](term-pqc.md)対応の目標を公表しました。対象はUSDC、EURC、Arc、CCTP、Gateway、Circle Mint、cirBTC、USYCの8製品で、高額な管理操作、発行、カストディに使う最重要鍵を2027年3月31日までに耐量子化する目標です。12月4日に公表した段階計画の続報で、期限を初めて明示しました。エコシステム全体にも同じ日付までの対応と、古典暗号が想定より早く弱体化した場合の緊急計画を求めています。

Arcでは既に、NIST標準の[SLH-DSA](term-slh-dsa.md)署名をオンチェーンで検証できるプリコンパイルが稼働しており、[ML-DSA](term-ml-dsa.md)-65の追加も計画されています。原則として挙げられているのは[暗号アジリティ](term-crypto-agility.md)、重要操作でのハイブリッド検証、既存コントラクトとの後方互換性です。

もう一つの柱が、今週中に開始予定の公開レジストリ「PQ Key Registry」です。既存アカウントの多くはまだ耐量子鍵へ移行できず、古典署名が破られれば攻撃者と正規所有者をオンチェーンで区別できません。そこで、事前に耐量子方式の所有証明を記録しておくことで、回復の根拠を作るという設計です。個人ウォレットから取引所、カストディアンまで、対応チェーンでトランザクションに署名するだけで記録でき、他の発行体やプロトコルも同じ記録を利用できるとされています。

USDC・EURC保有者には現時点で必要な対応はないと案内されています。なお目標日付は将来見通しとして公表されたもので、保証ではありません。
