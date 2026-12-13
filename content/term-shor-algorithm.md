---
type: glossary-term
title: Shorのアルゴリズム
description: 素因数分解と離散対数を量子コンピューターで高速に解くアルゴリズム。RSAや楕円曲線暗号を破る根拠。
profile: sorane-okf/0.3
term_id: shor-algorithm
tags: [quantum, fundamentals]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/Projects/post-quantum-cryptography/post-quantum-cryptography-standardization
    title: NIST PQC標準化プロジェクト
---

Shorのアルゴリズムは、1994年に発表された量子アルゴリズムで、素因数分解と離散対数問題を多項式時間で解きます。十分な規模の誤り訂正量子コンピューターがあれば、[RSA](term-rsa.md)、[ECDSA](term-ecdsa.md)、[X25519](term-x25519.md)などの従来の公開鍵暗号は破られます。

[PQC](term-pqc.md)移行が必要な理由そのものであり、移行期限はこの種の機械（[CRQC](term-crqc.md)）の出現時期の見積もりと、データの秘匿期間から逆算されます。
