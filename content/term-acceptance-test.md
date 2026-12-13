---
type: glossary-term
title: 受入試験
description: 納入された製品・サービスが仕様どおりかを発注側が確認する試験。PQC対応の主張を実接続で裏付ける場面で使う。
profile: sorane-okf/0.3
term_id: acceptance-test
tags: [procurement, operations]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/pubs/ir/8547/final
    title: NIST IR 8547・PQC移行
---

受入試験は、納入物が契約仕様を満たすかを発注側が確認する試験です。PQC移行では、ベンダーの[「PQC対応済み」](term-pqc-ready.md)の主張を、実際に耐量子方式で接続できるか、既定で有効か、失敗時にどう振る舞うかまで含めて検証します。

試験項目は調達仕様の段階で、方式とパラメーター、確認方法（ログ、ハンドシェイクの観測、[CBOM](term-cbom.md)の提出など）とセットで定めておくと、納入後の争いを避けられます。
