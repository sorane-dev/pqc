---
type: article
title: "Fireblocks、Bitcoinの現行ルールで動く耐量子取引形式を公開"
description: "既存のコンセンサスルールで動く実装を公開した。Bitcoin全体の署名移行とは別の取り組み。"
timestamp: '2026-12-01'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [bitcoin, signatures, implementation]
sources:
  - resource: "https://www.fireblocks.com/blog/post-quantum-bitcoin-pqb-launch"
    title: "FireblocksのPQB発表"
  - resource: "https://github.com/fireblocks-labs/pqb"
    title: "Fireblocks Labsの公開リポジトリ"
---

## 現行ルールで支出条件を追加する実証

Fireblocksは12月1日、Bitcoinの現行コンセンサスルールで耐量子の支出条件を扱う「Post-Quantum Bitcoin（PQB）」を公開しました。ハッシュに基づく条件と従来のECDSA署名を組み合わせる方式で、対象は新たにこの形式でロックした資金です。同社は実装と設計の説明を公開し、メインネットでの実証例も紹介しています。

## ネットワークでの中継と取引の有効性

Bitcoinでは、ブロック内の取引の有効性を判定する規則と、各ノードが未確認の取引を中継する際のポリシーがあります。同社の説明では、PQBを支出する取引は前者に適合し、一方で多くのノードの通常の中継ポリシーから外れます。発表は、対応するマイナーが受け付けた取引をブロックに入れる経路を紹介しています。

## ウォレット・カストディで確認する条件

業務での採用を評価する場合は、ロックと支出の両方をどの実装で検証したか、誰が取引を受け付けるか、費用や所要時間、保管・復旧をどう扱うかを確認します。同社自身は、長期的にはソフトフォークでプロトコルに耐量子署名を追加する方向を支持しています。実証で使える形式と、将来ウォレットやノードが標準的に扱える形式は、それぞれの進捗を追えます。
