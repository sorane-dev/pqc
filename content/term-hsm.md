---
type: glossary-term
title: HSM（ハードウェアセキュリティモジュール）
description: 暗号鍵を耐タンパー性のある専用ハードウェア内で生成・保管し、暗号操作を行う装置。
profile: sorane-okf/0.3
term_id: hsm
tags: [inventory, operations]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/pubs/fips/140-3/final
    title: NIST FIPS 140-3・暗号モジュール要件
---

HSM（Hardware Security Module）は、鍵を専用ハードウェアの境界内に閉じ込め、暗号化や署名の操作だけを外に提供する装置です。CAの署名鍵や決済の鍵など、漏えい影響の大きい鍵の保管に使われます。

PQC移行では、HSMのファームウェアが[ML-DSA](term-ml-dsa.md)などの耐量子方式に対応するか、対応時期と認証（FIPS 140-3等）の状況が移行計画の制約になります。クラウドの[KMS](term-kms.md)の背後でHSMが使われる構成もあります。
