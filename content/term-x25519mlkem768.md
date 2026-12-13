---
type: glossary-term
title: X25519MLKEM768
description: TLS 1.3でX25519とML-KEM-768を組み合わせるハイブリッド鍵交換グループ。現在の耐量子TLSで最も広く使われている。
profile: sorane-okf/0.3
term_id: x25519mlkem768
tags: [tls, key-exchange]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://www.rfc-editor.org/rfc/rfc10024.html
    title: IETF RFC 10024・TLS 1.3のハイブリッド鍵交換
---

X25519MLKEM768は、TLS 1.3の鍵交換で従来方式のX25519と[ML-KEM](term-ml-kem.md)-768を組み合わせる[ハイブリッド鍵交換](term-hybrid-key-exchange.md)グループです。両方式で得た共有秘密を連結して通信鍵を導出します。

ブラウザやCDNで既に広く有効化されており、公開Webの耐量子鍵交換の事実上の標準になっています。ただしこれは鍵交換の移行であり、証明書の署名方式の移行とは別です。
