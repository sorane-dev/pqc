---
type: glossary-term
title: KEM（鍵カプセル化メカニズム）
description: 公開鍵を使って、通信する二者が同じ秘密の値を得るための仕組み。
profile: sorane-okf/0.3
term_id: kem
tags: [key-exchange, fundamentals]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/pubs/fips/203/final
    title: NIST FIPS 203
  - resource: https://www.rfc-editor.org/rfc/rfc9794.html
    title: IETF RFC 9794・ハイブリッド方式の用語
---

KEMはKey Encapsulation Mechanismの略です。鍵を生成した側が公開鍵を渡すと、相手はその公開鍵から共有秘密と暗号文を作り、暗号文を返します。鍵を生成した側は、秘密鍵と受け取った暗号文から同じ共有秘密を取り出せます。

この共有秘密をもとに通信の暗号鍵を導出できます。[ML-KEM](term-ml-kem.md)はKEMの一つです。
