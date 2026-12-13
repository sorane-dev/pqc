---
type: glossary-term
title: NIST IR 8547
description: NISTのPQC移行報告書。量子に弱い公開鍵暗号を2030年後に非推奨、2035年後に禁止とする期限を示す。
profile: sorane-okf/0.3
term_id: ir-8547
tags: [nist, migration]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/pubs/ir/8547/final
    title: NIST IR 8547・Transition to Post-Quantum Cryptography Standards
---

NIST IR 8547は、耐量子暗号標準への移行方針を示す報告書で、2026年10月27日に最終版が公開されました。[RSA](term-rsa.md)、[ECDSA](term-ecdsa.md)、Diffie-Hellmanなど量子コンピューターに弱い公開鍵暗号は、鍵長によらず2030年後に非推奨（deprecated）、2035年後にNIST標準上禁止（disallowed）とされています。

非推奨は「使えるがリスクを所有者が判断する」、禁止は「その用途に使えない」という意味です。報告書自体が直接義務を課すわけではありませんが、各国の期限や調達要件の参照点になっています。
