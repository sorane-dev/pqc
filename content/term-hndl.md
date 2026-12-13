---
type: glossary-term
title: HNDL（Harvest Now, Decrypt Later）
description: 暗号化された通信を今のうちに収集し、将来の計算能力を使って解読を試みること。
profile: sorane-okf/0.3
term_id: hndl
tags: [migration, fundamentals]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/FAQ/index.html
    title: NIST NCCoE・PQC移行FAQ
---

たとえば、今日送ったデータが10年後も機密である場合、その間に保存済みの通信を解読されると情報が漏れます。後から通信方式を変えても、すでに収集されたコピーには変更が及びません。

[PQC](term-pqc.md)への移行順を決める際には、データの機密性を保ちたい期間と、[鍵交換の移行](term-hybrid-key-exchange.md)にかかる期間を見積もります。
