---
type: glossary-term
title: 「PQC対応済み」の定義
description: ベンダーの「PQC対応済み」が何を指すかは製品ごとに異なるため、方式・範囲・既定値・検証方法まで確認が必要という論点。
profile: sorane-okf/0.3
term_id: pqc-ready
tags: [procurement, migration]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/pubs/ir/8547/final
    title: NIST IR 8547・PQC移行
---

「PQC対応済み」という表示は、対応した方式（[ML-KEM](term-ml-kem.md)か[ML-DSA](term-ml-dsa.md)か）、対象範囲（鍵交換だけか証明書の署名までか）、既定で有効か設定が必要か、相互運用の相手方まで含むかで意味が大きく変わります。

調達や[受入試験](term-acceptance-test.md)では、方式とパラメーター、既定値、無効化できるか、ログや[CBOM](term-cbom.md)で確認できるかを仕様として指定し、実接続で検証します。
