---
type: glossary-term
title: PQXDH（Signalプロトコル）
description: Signalが採用した、X25519とKyber（ML-KEMの前身）を組み合わせる初期鍵合意プロトコル。
profile: sorane-okf/0.3
term_id: pqxdh
tags: [messaging, key-exchange]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://signal.org/docs/specifications/pqxdh/
    title: Signal・PQXDH仕様
---

PQXDHはSignalプロトコルの初期鍵合意を拡張し、[X25519](term-x25519.md)とCRYSTALS-Kyber（[ML-KEM](term-ml-kem.md)の前身）を組み合わせた方式です。2023年に導入され、[HNDL](term-hndl.md)型の将来解読に備える初期の実運用例になりました。

メッセージングの耐量子化では、初期鍵合意だけでなく、継続的な鍵更新（ラチェット）側の対応も論点になります。未対応のアプリとの差は、プロトコル仕様の公開有無でも判断できます。
