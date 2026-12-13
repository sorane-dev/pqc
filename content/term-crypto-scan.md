---
type: glossary-term
title: 暗号スキャン
description: コード、設定、通信、証明書などを自動走査して暗号の使用箇所を洗い出す手法。
profile: sorane-okf/0.3
term_id: crypto-scan
tags: [inventory]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://csrc.nist.gov/Projects/post-quantum-cryptography/post-quantum-cryptography-standardization
    title: NIST PQC標準化プロジェクト
---

暗号スキャンは、ソースコード、設定ファイル、TLS通信、証明書、鍵ストアなどを自動で走査し、どこでどの暗号が使われているかを洗い出す手法です。[暗号インベントリ](term-cryptographic-inventory.md)作りの出発点になります。

スキャンで見つかるのは検出可能な範囲だけです。0件でも「使っていない」とは限らず、走査範囲と検出方法をあわせて記録します。[SBOM](term-sbom.md)や[CBOM](term-cbom.md)と突き合わせると漏れを減らせます。
