---
type: glossary-term
title: 暗号インベントリ
description: 組織のシステムやサービスのどこで、何のために、どの暗号を使っているかを記録した台帳。
profile: sorane-okf/0.3
term_id: cryptographic-inventory
tags: [inventory, migration]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/FAQ/index.html
    title: NIST NCCoE・PQC移行FAQ
---

暗号の棚卸しで作る台帳を英語でCryptographic Inventoryと呼びます。たとえばTLSの利用箇所ごとに、鍵交換の方式、証明書、担当者、更新時期を記録します。

製品ごとの[CBOM](term-cbom.md)と運用中の設定や観測結果を照合すると、[PQC](term-pqc.md)への移行で変更が必要な箇所を絞り込めます。
