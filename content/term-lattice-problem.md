---
type: glossary-term
title: 格子問題
description: 格子上の短いベクトル探索などの計算問題。ML-KEMやML-DSAの安全性の土台。
profile: sorane-okf/0.3
term_id: lattice-problem
tags: [fundamentals]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/pubs/fips/203/final
    title: NIST FIPS 203・ML-KEM
---

格子問題は、多次元格子の中で短いベクトルを見つけることや、誤差付きの連立方程式を解くこと（LWE）などの計算問題の総称です。古典・量子どちらのコンピューターでも効率よく解く方法が知られていません。

[ML-KEM](term-ml-kem.md)、[ML-DSA](term-ml-dsa.md)、[FN-DSA](term-fn-dsa.md)はいずれも格子問題に基づきます。同じ土台に依存する方式が多いため、格子暗号の解読研究の進展は移行計画全体に影響し、符号ベースの[HQC](term-hqc.md)のような別系統の方式が備えとして用意されています。
