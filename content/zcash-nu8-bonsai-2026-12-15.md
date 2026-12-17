---
type: article
title: "Zcash、NU8のメインネット有効化高を確定：Bonsai耐量子アドレスは12月17日ごろ"
description: "ZcashのネットワークアップグレードNU8について、メインネット有効化高が確定しました。SPHINCS+由来のハッシュベース署名Bonsaiを使う新しい透明アドレスが導入されます。ただし仕様はDraftで外部監査中です。"
timestamp: '2026-12-15'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [digital-assets, migration]
sources:
  - resource: "https://zips.z.cash/zip-0280"
    title: "ZIP 280（NU8有効化）"
  - resource: "https://zips.z.cash/zip-0274"
    title: "ZIP 274（Bonsaiアドレス）"
---

## 有効化高の確定

ZcashのZIP 280にメインネット有効化高3,685,000が入り、2026年12月17日03:22 UTCごろの見込みとなりました。テストネットでは12月11日に有効化済みです。

NU8は、[SLH-DSA](term-slh-dsa.md)（SPHINCS+）由来のハッシュベース署名Bonsaiを使う新しい透明アドレス、v7トランザクション、Saplingプールへの新規預入停止を含みます。Bonsaiは公開鍵40バイト、署名7,812バイトです。ハッシュベース署名は格子系と異なる安全性仮定に立つため、[ML-DSA](term-ml-dsa.md)とは別の選択肢として位置づけられます。

## 残る留保

ZIP 273／274／280はいずれもDraftで、Bonsaiは外部監査中とされ、独立した暗号レビューが完了したとは確認できません。有効化後も、保有者は新しいBonsaiアドレスへ資金を移す必要があり、既存アドレスが自動的に耐量子化するわけではありません。「耐量子化完了」ではなく、有効化高が確定し、監査とウォレット対応が残る段階です。

## 追記（2026年12月17日）：NU8がメインネットで有効化

Zcash Foundationは2026年12月17日、NU8がブロック高3,685,000でメインネットに有効化されたと発表しました。Bonsaiを使う新しい透明アドレスがプロトコルの一部になりました。既存アドレスはそのまま使え、新しい保護は資金を耐量子アドレスへ移して初めて得られます。対応ウォレットが順次必要です。透明アドレスでは金額と送金が公開され、シールド送金の仕組みは変わりません。Saplingプールは新規資金を受け付けなくなり、既存のSapling内ZECは移動できます。Zebraは8.0.0からNU8に対応し、7.0.0と7.2.0はブロック高3,684,728で停止しました。

出典：Zcash Foundation「NU8 is live: post-quantum signatures arrive on Zcash Mainnet」（2026年12月17日）https://zfnd.org/nu8-is-live-post-quantum-signatures-arrive-on-zcash-mainnet
