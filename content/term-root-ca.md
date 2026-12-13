---
type: glossary-term
title: ルートCA
description: 証明書の信頼の起点となる自己署名CA。ブラウザやOSの信頼ストアに登録される。
profile: sorane-okf/0.3
term_id: root-ca
tags: [pki]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://www.rfc-editor.org/rfc/rfc5280.html
    title: IETF RFC 5280・X.509証明書
---

ルートCAは、自分自身に署名したルート証明書を持つ認証局で、証明書チェーンの信頼の起点です。ブラウザやOSは信頼ストアに登録されたルートCAを起点に、[中間CA](term-intermediate-ca.md)を経てサーバー証明書までを検証します。

ルートCAの鍵は寿命が長く入れ替えが難しいため、耐量子署名への移行では最も計画が要る部分です。ブラウザ側の信頼停止期限は、配下の証明書全体に影響します。
