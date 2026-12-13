---
type: glossary-term
title: バリデーター署名
description: EthereumなどのPoSチェーンで、バリデーターがブロック提案や投票に使う署名。耐量子化ではサイズと集約が課題になる。
profile: sorane-okf/0.3
term_id: validator-signature
tags: [digital-assets, signatures]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://ethereum.org/en/roadmap/
    title: Ethereumロードマップ
---

バリデーター署名は、Proof of Stakeのブロックチェーンでバリデーターがブロック提案や投票（アテステーション）に付ける署名です。Ethereumでは現在BLS署名が使われ、多数の署名を集約できることが前提になっています。

耐量子署名は一般にサイズが大きく集約も難しいため、ウォレットの署名とは別に、通信量と検証コストの面で移行設計が要ります。
