---
type: glossary-term
title: SLSA（署名付き来歴）
description: ソフトウェアのビルド来歴（provenance）に署名し、配布物がどのソースと手順から作られたか検証できるようにする枠組み。
profile: sorane-okf/0.3
term_id: slsa
tags: [slsa]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://slsa.dev/
    title: SLSA公式サイト
---

SLSA（Supply-chain Levels for Software Artifacts）は、ビルドの来歴情報に署名を付け、配布物が主張どおりのソースコードとビルド手順から生成されたかを検証できるようにする枠組みです。

[SBOM](term-sbom.md)や[CBOM](term-cbom.md)が手元の配布物と同じビルドのものかを確認する手段になります。来歴への署名自体も将来は耐量子署名への移行対象です。
