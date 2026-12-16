---
type: article
title: "SolanaのAnza、ML-DSA-44で21,000 TPSを実測：SLH-DSA-128sは11,000 TPS、サイズ上限が分かれ目"
description: "Solanaのクライアント開発者Anzaは2026年12月16日、耐量子署名2方式をプライベートなプロトタイプクラスタで実測したと発表しました。単純送金でML-DSA-44が21,000 TPS、SLH-DSA-128sが11,000 TPSで、どちらも現在のメインネット処理量を上回る一方、取引サイズ上限への適合では差が出ました。"
timestamp: '2026-12-16'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [digital-assets, migration, implementation]
sources:
  - resource: "https://cryptobriefing.com/anza-post-quantum-signatures-solana-tps/"
    title: "Crypto Briefing「Anza tests post-quantum signature schemes on Solana」（2026年12月16日）"
  - resource: "https://coinmarketcap.com/academy/article/solana-post-quantum-signature-test-21k-tps"
    title: "CoinMarketCap「Solana Post-Quantum Test Hits 21K TPS Ahead of 2027 Mainnet Goal」"
---

SolanaのバリデータクライアントAgaveを開発するAnzaは2026年12月16日、耐量子署名方式2件をプライベートなプロトタイプクラスタで実行したと発表しました。単純な送金取引での実測値は、[ML-DSA](term-ml-dsa.md)-44が毎秒21,000取引（TPS）、[SLH-DSA](term-slh-dsa.md)-128sが11,000 TPSです。Anzaは、どちらも現在のSolanaメインネットの処理量をまかなえるとしています。12月1日に実測されたFalcon-512の約18,400 TPSに続く、3方式目の比較材料になります。

差が出たのは速度よりもサイズです。ML-DSA-44で署名した送金取引は約3.9KB、SLH-DSA-128sでは約8KBになりました。平均的なメインネット取引（約1,097バイト）に署名を付け替えた場合、ML-DSA-44は提案中の8,192バイト上限に収まりますが、SLH-DSA-128sは上限を超えるとAnzaは指摘しています。次の課題として、ブロック当たりの断片（shred）上限の引き上げを挙げています。

留保も明確です。実測はメインネットではなくプライベートクラスタで、負荷は最も単純な送金のみです。耐量子化したのは利用者の取引署名だけで、バリデータの投票はハッシュベース方式Ax、shredの署名は従来のEd25519のままでした。型付き取引署名者（SIMD-0759）や取引サイズ上限の引き上げ（SIMD-0742）も、まだ提案段階です。

Solanaは2027年3月31日までにメインネットで資産の耐量子保護を、2027年末までに耐量子コンセンサスを目指しています。今回の実測は、その期限に向けて「どの署名方式なら現行の処理量とサイズ制約に収まるか」を絞り込む材料として読めます。
