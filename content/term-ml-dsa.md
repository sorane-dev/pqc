---
type: glossary-term
title: ML-DSA
description: 格子問題に基づくデジタル署名方式。NISTがFIPS 204で標準化した。
profile: sorane-okf/0.3
term_id: ml-dsa
tags: [signatures, standards, nist]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/pubs/fips/204/final
    title: NIST FIPS 204
  - resource: https://www.rfc-editor.org/rfc/rfc9794.html
    title: IETF RFC 9794・ハイブリッド方式の用語
---

ML-DSAはModule-Lattice-Based Digital Signature Algorithmの略です。CRYSTALS-Dilithiumをもとにしています。署名者は秘密鍵でデータに署名し、受け手は対応する公開鍵で署名を検証します。

[ML-KEM](term-ml-kem.md)を使って通信鍵を確立できる環境でも、署名をML-DSAに移行するには署名の作成側と検証側の両方で対応が必要です。
