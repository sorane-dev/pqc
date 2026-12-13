---
type: glossary-term
title: ハイブリッド鍵交換
description: 従来の方式と耐量子方式を組み合わせ、ひとつの鍵交換で共有秘密を確立する方式。
profile: sorane-okf/0.3
term_id: hybrid-key-exchange
tags: [key-exchange, tls, ssh]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://www.rfc-editor.org/rfc/rfc10024.html
    title: IETF RFC 10024・TLS 1.3のハイブリッド鍵交換
  - resource: https://www.rfc-editor.org/rfc/rfc9794.html
    title: IETF RFC 9794・ハイブリッド方式の用語
---

TLS 1.3の `X25519MLKEM768` では、X25519で得た共有秘密と[ML-KEM-768](term-ml-kem.md)で得た共有秘密を連結し、通信鍵の導出に使います。

鍵交換の方式を見ただけでは、サーバーの認証に使った署名方式はわかりません。証明書や認証署名の[PQC](term-pqc.md)対応は別に確認します。
