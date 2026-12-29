---
type: article
title: "Aptos、ML-DSA-44をdevnetで有効化　mainnetのSLH-DSAに格子ベースの選択肢を追加"
description: "12月24日、Aptosはアカウント向けの耐量子署名ML-DSA-44を開発用ネットワークdevnetで有効化したと発表した。mainnetで既に使えるハッシュベースのSLH-DSAに、格子ベースの選択肢が加わる。ML-DSA-44のmainnet導入時期は示されていない。"
timestamp: '2026-12-24'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [digital-assets, signatures, migration]
sources:
  - resource: "https://www.tradingview.com/news/coindar:0fff16e8d094b:0-aptos-enabled-ml-dsa-44-on-devnet/"
    title: "Aptos Enabled ML-DSA-44 on Devnet（公式投稿の引用）"
---

## devnetで有効化、mainnetはSLH-DSAのみ

Aptosは12月24日、アカウント向けのもう一つの耐量子署名の選択肢として、ML-DSA-44をdevnet（開発用ネットワーク）で有効化したと発表しました。ML-DSA-44はNISTがFIPS 204として標準化した格子ベースの署名方式で、公開鍵は1,312バイト、署名は2,420バイトです。

Aptosでは、ハッシュベースのSLH-DSAがガバナンス提案AIP-137を経て12月21日にmainnetで有効化されています。今回のML-DSA-44はそれを補う位置づけで、格子ベースを好む利用者向けの選択肢としてdevnetで試せる段階です。mainnetへの導入時期や、それに向けたガバナンス提案は発表時点で示されていません。

## 署名方式の選択肢を複数持つ形

SLH-DSAは保守的なハッシュベース方式ですが署名が大きく、ML-DSA-44は署名が小さい代わりに格子問題の仮定に依拠します。Aptosは先にmainnetでSLH-DSAを入れ、次にdevnetでML-DSA-44を検証する順序を取りました。

アカウント署名の移行では、方式そのものだけでなく、ウォレットやSDK、鍵のローテーション手順まで揃って初めて利用者が移れます。ML-DSA-44については、devnetでの検証結果と、mainnet提案が出るかどうかが次の確認点になります。
