---
type: glossary-term
title: Groverのアルゴリズム
description: 探索を平方根分高速化する量子アルゴリズム。共通鍵暗号やハッシュには鍵長・出力長の拡大で対処できる。
profile: sorane-okf/0.3
term_id: grover-algorithm
tags: [quantum, fundamentals]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/Projects/post-quantum-cryptography/post-quantum-cryptography-standardization
    title: NIST PQC標準化プロジェクト
---

Groverのアルゴリズムは、総当たり探索を平方根分だけ高速化する量子アルゴリズムです。共通鍵暗号の鍵探索やハッシュの原像探索が対象になります。

[Shorのアルゴリズム](term-shor-algorithm.md)と違い、AESやSHA-2/SHA-3は鍵長や出力長を十分に取る（AES-256、SHA-384以上など）ことで当面対処できるとされ、PQC移行で全面入替えの対象にはなっていません。
