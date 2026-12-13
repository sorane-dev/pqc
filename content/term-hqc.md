---
type: glossary-term
title: HQC
description: 誤り訂正符号に基づく鍵カプセル化メカニズム。ML-KEMの代替としてNISTが2025年3月に標準化対象に選定した。
profile: sorane-okf/0.3
term_id: hqc
tags: [key-exchange]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/Projects/post-quantum-cryptography/post-quantum-cryptography-standardization
    title: NIST PQC標準化プロジェクト
---

HQC（Hamming Quasi-Cyclic）は誤り訂正符号に基づく[KEM](term-kem.md)で、NISTが2025年3月11日に[ML-KEM](term-ml-kem.md)の代替として標準化対象に選定しました。[格子問題](term-lattice-problem.md)とは異なる数学的基盤を使うため、格子暗号に弱点が見つかった場合の備えになります。

2026年12月時点で標準は策定中です。鍵や暗号文のサイズはML-KEMより大きいため、採用時は通信量への影響を確認します。
