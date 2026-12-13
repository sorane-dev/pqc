---
type: glossary-term
title: ECDSA
description: 楕円曲線に基づくデジタル署名方式。TLS証明書やコード署名で広く使われているが、量子コンピューターに弱い。
profile: sorane-okf/0.3
term_id: ecdsa
tags: [signatures, fundamentals]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/pubs/fips/186-5/final
    title: NIST FIPS 186-5・デジタル署名標準
---

ECDSAは楕円曲線離散対数問題に基づく署名方式で、P-256やP-384などの曲線と組み合わせてTLS証明書、SSH、コード署名で広く使われています。鍵と署名が小さいのが利点です。

[Shorのアルゴリズム](term-shor-algorithm.md)により十分な規模の量子コンピューターで破られるため、[NIST IR 8547](term-ir-8547.md)では2030年後に非推奨、2035年後に禁止とされています。移行先は[ML-DSA](term-ml-dsa.md)や[複合署名](term-composite-ml-dsa.md)です。
