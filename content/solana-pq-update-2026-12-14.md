---
type: article
title: "Solana、devnetでPQC署名によるスワップ等が稼働：12月14日更新"
description: "Solana Foundationが12月14日に耐量子対応の進捗を更新しました。PQCプロトタイプクラスタは全署名PQCで18k TPSを維持し、devnetではPQC署名によるスワップや送金が動いています。"
timestamp: '2026-12-15'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [digital-assets, migration, implementation]
sources:
  - resource: "https://solana.com/news/post-quantum-update-december-14"
    title: "Solana Foundation「Post-Quantum Update: December 14」"
---

## devnet実証の進捗

Solana Foundationは2026年12月14日、AnzaのPQCプロトタイプクラスタが全署名PQCで18k TPSを維持し、devnetではPQC署名によるスワップ、送金、アプリ更新が動いていると発表しました。SquadsではFalcon-512署名がメインネットで動作し、[ML-DSA](term-ml-dsa.md)はdevnet段階です。[FN-DSA](term-fn-dsa.md)（Falcon）系とML-DSA系の両方を並行して試している形です。

## 期限は不変

目標は従来どおり、2027年3月31日に資産保護、2027年末にQuantumglowによるPQCコンセンサスです。今回の更新で期限自体は変わっておらず、devnet実証と新規SIMD提案が進んだ進捗として読むのが適切です。署名サイズの増大がスループットと手数料にどう効くかは、メインネット移行時の論点として残ります。
