---
type: article
title: "SwissquoteとTaurus、銀行として初のメインネット耐量子取引を実行：SLH-DSAとHSM、MPCは使わず"
description: "スイスのデジタル資産基盤Taurusは12月15日、Swissquoteと共同で、Circle設計のArcメインネット上で銀行として初の実取引をNIST標準のSLH-DSA署名で実行したと発表しました。鍵はThalesのHSMに置き、SLH-DSA向けMPCは未成熟として使っていません。"
timestamp: '2026-12-15'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [digital-assets, signatures]
sources:
  - resource: "https://www.taurushq.com/blog/taurus-announces-that-it-has-executed-together-with-swissquote-on-taurus-protect-digital-asset-custody-solution-the-first-ever-post-quantum-transactions/"
    title: "Taurus公式発表（2026年12月15日）"
---

## 実行された取引

Taurusは12月15日、カストディ基盤Taurus-PROTECTを使い、Swissquoteと共同でCircle設計のレイヤー1ブロックチェーンArcのメインネット上で、銀行として初の実（live）[耐量子](term-pqc.md)取引を実行したと発表しました。認可にはNIST標準の[SLH-DSA](term-slh-dsa.md)（FIPS 205、SLH-DSA-SHA2-128s）署名を使っています。「銀行として初」はTaurus側の主張です。

ArcはSLH-DSA署名のオンチェーン検証をネイティブに備えており、スマートアカウントが決済前に署名を検証しました。Ethereumでは本番網ではなくSepoliaテストネットで同じ流れを実行し、ネイティブ検証がないためERC-4337のスマートアカウント契約内で署名を検証しています。アカウントと鍵を分離するERC-4337により、プロトコル変更を待たずにアカウント単位で楕円曲線署名の検証をSLH-DSAへ置き換えた、という設計です。

## 含意：MPCを捨ててHSMに寄せた

注目点は鍵の守り方です。SLH-DSAはハッシュ関数のみに依存する保守的な選択ですが、楕円曲線鍵のように鍵を分割共有する数学的構造を持ちません。Taurusは、SLH-DSA向けMPC（マルチパーティ計算）はまだ初期研究段階で、一部パラメータセットでは数学的に成立しないとして使わず、鍵をFIPS 140-3認証のThales製[HSM](term-hsm.md)に置きました。つまり耐量子署名への移行は、閾値カストディという既存の safeguard とのトレードオフを伴い得ます。

TaurusのSébastien Pasche氏は、標準化済み耐量子署名が銀行の文脈で既に使えることの実証だと述べています。ただし実証はArcという対応済みチェーン上であり、BitcoinやEthereum本番網のような未対応ネットワークでは、署名方式そのものの採用を待つ必要があります。[暗号アジリティ](term-crypto-agility.md)をアカウント層で確保する手法が、どこまで一般化するかが見どころです。
