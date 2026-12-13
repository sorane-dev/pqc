---
type: glossary-term
title: 中間CA
description: ルートCAに署名され、サーバー証明書などを発行する下位の認証局。
profile: sorane-okf/0.3
term_id: intermediate-ca
tags: [pki]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://www.rfc-editor.org/rfc/rfc5280.html
    title: IETF RFC 5280・X.509証明書
---

中間CAは[ルートCA](term-root-ca.md)（または上位の中間CA）に署名された証明書を持ち、実際にサーバー証明書などを発行する認証局です。ルート鍵をオフラインに保ち、日常の発行を中間CAに任せることで被害範囲を限定します。

PQC移行では、中間CA証明書の署名方式と、発行する証明書の鍵・署名方式の両方が論点になります。[MTC](term-mtc.md)のような新しい証明書形式も、この発行経路の置き換えとして議論されています。
