---
type: glossary-term
title: 前方秘匿性
description: 長期鍵が漏えいしても過去の通信内容が解読できない性質。一時鍵を使う鍵交換で得られる。
profile: sorane-okf/0.3
term_id: forward-secrecy
tags: [key-exchange, fundamentals]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://www.rfc-editor.org/rfc/rfc8446.html
    title: IETF RFC 8446・TLS 1.3
---

前方秘匿性（Forward Secrecy）は、サーバーの長期秘密鍵が将来漏えいしても、過去に記録された通信が解読できない性質です。接続ごとに一時的な鍵交換を行うことで得られます。

ただし従来方式の鍵交換では、記録した通信を将来の量子コンピューターで解読する[HNDL](term-hndl.md)には耐えられません。[ハイブリッド鍵交換](term-hybrid-key-exchange.md)への移行は、前方秘匿性を保ったまま耐量子化する手段です。
