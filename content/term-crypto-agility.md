---
type: glossary-term
title: 暗号アジリティ
description: セキュリティと業務の継続性を保ちながら、使っている暗号方式を変更できる能力。
profile: sorane-okf/0.3
term_id: crypto-agility
tags: [migration, operations]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/FAQ/index.html
    title: NIST NCCoE・PQC移行FAQ
---

Crypto Agilityとも呼ばれます。たとえば署名方式を変更する場合、署名する側だけを更新すると、古い検証環境でソフトウェアの更新を受け取れなくなることがあります。

[暗号インベントリ](term-cryptographic-inventory.md)で影響するシステムを特定し、検証側の対応、署名側の切り替え、旧方式の廃止を順に進められるようにします。
