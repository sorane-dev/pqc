---
type: glossary-term
title: PQC（耐量子計算機暗号）
description: 従来のコンピューターと量子コンピューターの両方を使った攻撃に耐えるよう設計された暗号の総称。
profile: sorane-okf/0.3
term_id: pqc
tags: [fundamentals]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/FAQ/index.html
    title: NIST NCCoE・PQC移行FAQ
  - resource: https://csrc.nist.gov/pubs/fips/203/final
    title: NIST FIPS 203
  - resource: https://csrc.nist.gov/pubs/fips/204/final
    title: NIST FIPS 204
  - resource: https://csrc.nist.gov/pubs/fips/205/final
    title: NIST FIPS 205
---

PQCはPost-Quantum Cryptographyの略です。既存のコンピューターで実行できます。

「PQC対応」の範囲を確認するには、何に使う暗号かを区別します。たとえば、通信相手と秘密を共有する用途には[ML-KEM](term-ml-kem.md)、ソフトウェアに署名する用途には[ML-DSA](term-ml-dsa.md)や[SLH-DSA](term-slh-dsa.md)があります。
