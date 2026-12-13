---
type: glossary-term
title: MTC（マークルツリー証明書）
description: CAが発行ログの木構造に署名し、証明書の包含証明で認証する新しいX.509証明書の形式。耐量子署名の大きさによる通信量増加を抑える狙いがある。
profile: sorane-okf/0.3
term_id: mtc
tags: [pki, signatures]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/
    title: IETF PLANTS WG・Merkle Tree Certificates
---

MTC（Merkle Tree Certificates）は、認証局が発行した証明書をログに記録し、その木構造（マークルツリー）への署名と、個々の証明書がログに含まれることの短い証明（包含証明）を組み合わせて認証する方式です。

[ML-DSA](term-ml-dsa.md)のような耐量子署名は鍵も署名も大きいため、従来方式のままではTLSハンドシェイクが膨らみます。MTCは署名をまとめて事前に配布することで、通常の接続で送る認証情報を小さく保とうとします。IETFのPLANTSワーキンググループで標準化が進んでいます。
