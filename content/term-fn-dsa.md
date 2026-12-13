---
type: glossary-term
title: FN-DSA
description: FALCONをもとにした格子ベースのデジタル署名方式。NISTがFIPS 206として標準化を進めている。
profile: sorane-okf/0.3
term_id: fn-dsa
tags: [signatures, standards]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization
    title: NIST PQC標準化プロジェクト
---

FN-DSAは、FALCONをもとにした格子問題ベースのデジタル署名方式です。[ML-DSA](term-ml-dsa.md)より鍵と署名が小さいのが特長で、サイズ制約のある用途での利用が想定されます。

NISTはFIPS 206として標準化を進めていますが、2026年12月時点で最終版は未公開です。実装の複雑さや浮動小数点演算の扱いが、採用時の確認事項になります。
