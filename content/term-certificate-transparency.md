---
type: glossary-term
title: 証明書透明性（CT）
description: 発行された証明書を公開ログに記録し、不正発行を検出できるようにする仕組み。
profile: sorane-okf/0.3
term_id: certificate-transparency
tags: [pki]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://www.rfc-editor.org/rfc/rfc6962.html
    title: IETF RFC 6962・Certificate Transparency
---

証明書透明性（Certificate Transparency、CT）は、CAが発行した証明書を追記専用の公開ログに記録し、ドメイン所有者や第三者が不正発行を検出できるようにする仕組みです。ブラウザは証明書提示時にログへの登録証跡（SCT）を要求します。

[MTC](term-mtc.md)はこのログの考え方を証明書形式自体に組み込み、耐量子署名の通信量を抑えようとする設計です。
