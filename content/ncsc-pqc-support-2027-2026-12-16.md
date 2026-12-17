---
type: article
title: "英NCSC、2027年初頭にPQC移行支援ガイダンスを公表へ：IPsec／PKIは2月更新"
description: "英国NCSCは2026年12月16日、2027年初頭に「後悔しない行動」とサプライヤーへの質問事項のガイダンスを公表し、2月にIPsec／PKIガイダンスへPQC構成を追加する計画を示しました。最優先システムの移行焦点2031年1月1日は不変です。"
timestamp: '2026-12-16'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [policy, migration, uk, operations]
sources:
  - resource: "https://www.ncsc.gov.uk/blogs/supporting-the-uk-through-the-migration-to-post-quantum-cryptography"
    title: "NCSC公式ブログ「Supporting the UK through the migration to post-quantum cryptography」（2026年12月16日）"
---

英国の国家サイバーセキュリティセンター（NCSC）は2026年12月16日、PQC移行を支援する2027年初頭の公表計画を示しました。暗号担当Principal Technical DirectorのJeremy B氏によるブログです。12月2日に各国機関とともに示された、最優先システムの移行焦点を2031年1月1日とする方針は変わらず、新しい期限の追加ではありません。

計画は四つです。第一に、年明け早々に「後悔しない行動（no-regret actions）」のガイダンスを公表します。例として、既存ガイダンスに沿ったTLS 1.3のPQC対応設定や、技術サプライヤーの記録を整えて各製品のPQC対応時期を把握できるようにすることが挙げられています。

第二に、ほぼ同時期にサプライヤーへの質問事項のガイダンスを出します。暗号リスクの管理を継続して支援できるか、最優先システムの基盤技術が必要な時期に間に合うかを確認するためのものです。調達側から供給側へ問いを立てる形は、[暗号棚卸し](term-cryptographic-inventory.md)と並ぶ移行実務の柱です。

第三に、2027年2月に技術ガイダンスを更新します。IPsecとPKIのガイダンスにPQC構成と解説を追加し、TLSガイダンスは旧来暗号からの移行経路を示し続けているか見直します。

第四に、規制対象の重要国家インフラ部門向けに、Cyber Assessment Framework（CAF）の原則達成にPQC移行がどう関わるかを示す解説を準備しています。あわせて、NCSC認定のPQCコンサルタンシーの利用も案内されています。

背景には、フロンティアAIによる既存暗号への発見が懸念を呼んだことがあります。NCSCは、広範で差し迫った脅威ではないとしつつ、AIの進展と量子計算の双方への備えとして、速やかで実効的なPQC移行が最善の緩和策だと位置づけています。期限そのものではなく、期限までに何を公表し組織が何をすべきかを具体化した点が今回の新規性です。
