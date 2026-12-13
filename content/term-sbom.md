---
type: glossary-term
title: SBOM（ソフトウェア部品表）
description: ソフトウェアを構成する部品とバージョンの一覧。暗号ライブラリの所在を特定する出発点になる。
profile: sorane-okf/0.3
term_id: sbom
tags: [sbom, inventory]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://www.cisa.gov/sbom
    title: CISA・SBOM
---

SBOM（Software Bill of Materials）は、ソフトウェアに含まれるライブラリや部品とそのバージョンを記録する部品表です。脆弱性対応やライセンス確認に使われてきました。

PQC移行では、OpenSSLなどの暗号ライブラリがどこに入っているかをSBOMで特定し、実際に使われている方式を[暗号スキャン](term-crypto-scan.md)や設定確認で裏付けて[CBOM](term-cbom.md)や[暗号インベントリ](term-cryptographic-inventory.md)につなげます。部品が載っていることと、耐量子方式が有効なことは別です。
