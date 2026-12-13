---
type: glossary-term
title: RSA
description: 素因数分解の困難さに基づく公開鍵暗号。署名と鍵輸送の両方に使われてきたが、量子コンピューターに弱い。
profile: sorane-okf/0.3
term_id: rsa
tags: [signatures, fundamentals]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/pubs/fips/186-5/final
    title: NIST FIPS 186-5・デジタル署名標準
---

RSAは大きな合成数の素因数分解が難しいことを安全性の根拠とする公開鍵暗号で、デジタル署名と鍵輸送の両方に長く使われてきました。

[Shorのアルゴリズム](term-shor-algorithm.md)で破られるため、[NIST IR 8547](term-ir-8547.md)では鍵長によらず2030年後に非推奨、2035年後に禁止です。署名は[ML-DSA](term-ml-dsa.md)へ、鍵確立は[ML-KEM](term-ml-kem.md)への移行が基本になります。
