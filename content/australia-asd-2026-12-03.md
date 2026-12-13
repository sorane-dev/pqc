---
type: article
title: "豪州ASD、2026年末までにPQC移行計画を具体化するよう要請"
description: "重要システムや長期保護が必要なデータから着手し、供給事業者にも対応予定の開示を求めた。"
timestamp: '2026-12-03'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [policy, operations, australia, migration, procurement]
sources:
  - resource: https://www.cyber.gov.au/blog/acting-now-on-post-quantum-cryptography
    title: 豪州ASDの12月3日声明
  - resource: https://www.cyber.gov.au/ism/2026-12/guidelines-for-cryptography
    title: 豪州Information Security Manual 12月版の暗号指針
---

## 2026年末までに計画を具体化

豪州のAustralian Signals Directorate（ASD）は、AIによる暗号研究の進展も踏まえ、2026年末までにPQC移行計画を具体化し、実施に着手するよう求めました。計画には、保護目標、許容するリスク、他システムや供給事業者への依存、保護対象データの価値を反映します。

着手の優先対象は、重要なシステム、機微性が高いデータや長期間保護するデータ、更新に時間のかかるシステムです。従来の公開鍵暗号を使う場所をCBOMなどに記録し、利用できるベンダー更新を適用していくことを勧めています。移行中も暗号研究や当局の助言を追い、方式を差し替えやすくしておくことが、ASDの示すもう一つの柱です。

## 方式と管理策は12月版のISMで確認

ASDは、ML-KEM-1024とML-DSA-87を、供給事業者に対応を促す例として挙げています。実際にどの方式や管理策を適用するかは、Information Security Manual（ISM）で、用途、システムの条件、参照版を確認します。例えば通信では、TLS 1.3の設定に加え、対向システムとの接続で適切な鍵交換が選ばれるかを試験できます。

## 既存製品の更新計画を調達に組み込む

供給事業者に求める内容には、ハードウェアを交換せずに方式を更新できる設計、既存製品への対応、ロードマップの明示が含まれます。購入・更新時には、対象製品の版、実際に配布される更新の予定、サポート終了時期を確認し、調達とシステム更改の工程を結び付けます。
