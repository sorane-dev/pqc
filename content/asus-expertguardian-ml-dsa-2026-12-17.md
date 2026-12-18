---
type: article
title: "ASUS、商用PCの信頼の根にML-DSA：2027年モデルの大半へ展開"
description: "ASUSは2026年12月17日、商用PC向けASUS ExpertGuardianのSecurity Processor Unitが自らのファームウェアをML-DSAで検証すると発表しました。2026年の一部モデルから、2027年のExpertBook・ExpertCenterの大半へ広げる計画です。"
timestamp: '2026-12-17'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [signatures, implementation, operations, procurement]
sources:
  - resource: "https://press.asus.com/news/press-releases/asus-expertguardian-post-quantum-cryptography-pqc-commercial-pcs/"
    title: "ASUS「ASUS Advances Post-Quantum Security for Commercial PCs Ahead of 2030 Transition Milestones」（2026年12月17日）"
---

ASUSは2026年12月17日、商用PC向けのセキュリティ基盤ASUS ExpertGuardianに耐量子暗号を組み込むと発表しました。ASUS Security Processor Unit（SPU）が自らのファームウェアを、NIST標準の耐量子署名方式[ML-DSA](term-ml-dsa.md)で検証します。2026年の一部モデルで始めており、2027年のExpertBookとExpertCenterの大半へ展開する計画です。ただし提供可否はモデルごとに異なると注記されています。

同社は背景として、米国国家安全保障局（NSA）の[CNSA 2.0](term-cnsa-2.md)を挙げています。米国の国家安全保障システム向け新規調達では2027年から原則CNSA 2.0対応が求められ、対応できない機器・サービスは例外を除き2030年末までに置き換える方向です。商用PCの買い替え周期は3〜5年であり、今買う機器が2030年以降も使われ得るため、調達時点で信頼の根を確認する必要がある、という説明です。

## 守るのは「将来の偽造」

ここで守る対象は通信内容の秘匿ではなく、ファームウェア更新の真正性です。十分な性能の量子計算機が現れれば、従来の公開鍵暗号で署名された更新を偽造し、悪意あるファームウェアを正規の更新に見せかける恐れがあります。起動過程では各段階が前段の完全性に依存するため、信頼の根が破られると後段の検査も信頼できなくなります。

## 含意と留保

PCのハードウェア側、しかも配備後に更新しにくい信頼の根へML-DSAが入ることは、調達時の確認項目が「OSやブラウザの鍵交換」から機器そのものの寿命へ広がることを示します。一方、発表はML-DSAのパラメータセット、古典署名との併用有無、SPU以外のBIOSや周辺ファームウェアの検証方式、第三者認証の有無を明らかにしていません。「PQC対応PC」と読む前に、対象モデルと検証範囲を個別に確認する必要があります。
