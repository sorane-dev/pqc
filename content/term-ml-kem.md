---
type: glossary-term
title: ML-KEM
description: 格子問題に基づく鍵カプセル化メカニズム。NISTがFIPS 203で標準化した。
profile: sorane-okf/0.3
term_id: ml-kem
tags: [key-exchange, standards, nist]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/pubs/fips/203/final
    title: NIST FIPS 203
  - resource: https://www.rfc-editor.org/rfc/rfc10024.html
    title: IETF RFC 10024・TLS 1.3のハイブリッド鍵交換
---

ML-KEMはModule-Lattice-Based Key-Encapsulation Mechanismの略です。CRYSTALS-Kyberをもとにした[耐量子](term-pqc.md)の[KEM](term-kem.md)で、通信相手と共有秘密を確立します。

TLS 1.3の `X25519MLKEM768` は、ML-KEMのパラメーターセットの一つ、ML-KEM-768をX25519と組み合わせる[ハイブリッド鍵交換](term-hybrid-key-exchange.md)です。
