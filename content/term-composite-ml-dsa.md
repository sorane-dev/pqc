---
type: glossary-term
title: 複合署名（Composite ML-DSA）
description: ML-DSAと従来の署名方式を一つの証明書・署名値に組み合わせ、両方の検証を必須とする方式。RFC 10073で標準化された。
profile: sorane-okf/0.3
term_id: composite-ml-dsa
tags: [signatures, pki]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://www.rfc-editor.org/rfc/rfc10073.html
    title: IETF RFC 10073・Composite ML-DSA
---

複合署名は、[ML-DSA](term-ml-dsa.md)とRSA、ECDSA、Ed25519などの従来方式を一つの証明書と署名値に組み合わせ、検証では両方の署名が正しいことを必須とする方式です。X.509証明書向けはRFC 10073で標準化されています。

どちらか一方の方式が破られても、もう一方が残れば安全性を保てる移行期の選択肢です。代わりに鍵と署名のサイズは両方式の合計になります。
