---
type: glossary-term
title: KMS（鍵管理サービス）
description: 暗号鍵の生成・保管・利用・失効を一元管理するサービス。クラウドKMSでは鍵素材を外に出さずに暗号操作を行う。
profile: sorane-okf/0.3
term_id: kms
tags: [cloud, operations]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final
    title: NIST SP 800-57 Part 1・鍵管理
---

KMS（Key Management Service）は、暗号鍵の生成、保管、ローテーション、失効、監査を一元管理するサービスです。クラウドKMSでは鍵素材そのものを取り出せず、暗号化や署名の操作だけをAPIで依頼する形が一般的です。

PQC移行では、[ML-KEM](term-ml-kem.md)や[ML-DSA](term-ml-dsa.md)の鍵をKMSが扱えるか、鍵の用途（署名用か鍵確立用か）を区別できるかが確認事項になります。[暗号インベントリ](term-cryptographic-inventory.md)には鍵IDと用途、方式を記録します。
