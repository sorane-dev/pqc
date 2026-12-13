---
type: article
title: 政府サイトのPQC対応を195か国で実測、日本はほぼ全サイトが対応
description: "PostQuantumSecurity.orgが12月9〜10日に195か国の政府公式サイト1,073件を調べたところ、応答したサイトの43%がハイブリッドML-KEM鍵交換に対応していた。日本は1〜2サイトを除いて対応していたとされる。"
timestamp: '2026-12-10'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [operations, measurement, key-exchange, tls]
sources:
  - resource: https://www.postquantumsecurity.org/publications/government-pqc-status.html
    title: 政府サイトの量子安全性調査（PostQuantumSecurity.org）
---

## 応答サイトの43%がハイブリッドML-KEMに対応

PostQuantumSecurity.orgは12月9〜10日、G20各国の公式サイト最大13件と、その他174か国の主要6サイト、計1,073件について、TLSでハイブリッド鍵交換グループ `X25519MLKEM768` を交渉できるかを調べました。応答した1,018件のうち438件（43%）が対応し、G20では199件中97件（49%）でした。英国、米国、EU、アフリカ連合は全サイトが対応し、オーストラリア、ドイツ、日本は1〜2サイトを除いて対応していたと報告されています。

一方、耐量子証明書を提示したサイトは一つもありませんでした。鍵交換の移行が先行し、認証側の移行はまだ始まっていない構図が実測でも確認できます。

## 読み方の注意

調査はドイツからの接続を基本とし、応答がなかったサイトは米国から再試行しています。ある時点・ある接続元からのスナップショットであり、古典方式のみだったことが直ちにそのサイトが現在安全でないことを意味するわけではありません。

それでも、公式のPQC移行期限を持つ政府ほど自国サイトの対応が進んでいる傾向が示されており、方針と実装の対応関係を見る材料になります。
