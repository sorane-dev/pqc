---
type: glossary-term
title: SLH-DSA
description: ハッシュ関数に基づくステートレスなデジタル署名方式。NISTがFIPS 205で標準化した。
profile: sorane-okf/0.3
term_id: slh-dsa
tags: [signatures, standards, nist]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/pubs/fips/205/final
    title: NIST FIPS 205
---

SLH-DSAはStateless Hash-Based Digital Signature Algorithmの略で、SPHINCS+をもとにしています。ステートレスとは、次の署名のために署名のたびに更新する状態を鍵ごとに管理する必要がないという意味です。

[ML-DSA](term-ml-dsa.md)と同じく署名の作成と検証に使います。両者は安全性の根拠となる数学的な性質が異なります。
