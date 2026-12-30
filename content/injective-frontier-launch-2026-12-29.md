---
type: article
title: "Injective、耐量子テストネットFrontierを開始　バリデータはML-DSA-65とEd25519の二重署名"
description: "12月29日、Injectiveは初の公開耐量子テストネットFrontierの開始を発表した。開始時点でバリデータ投票権の100%がML-DSA-65による耐量子署名を使うと同社は述べるが、mainnetの移行時期は示されておらず、テストネットは毎日リセットされる。"
timestamp: '2026-12-29'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [digital-assets, signatures, finance, migration]
sources:
  - resource: "https://injective.com/blog/injective-launches-frontier-post-quantum-finance-goes-live-on-testnet"
    title: "Injective Launches Frontier: Post-Quantum Finance Goes Live on Testnet（Injective公式）"
---

## 可決から2日で公開　ただしテストネットで毎日リセット

Injectiveは12月29日、初の公開耐量子テストネットFrontierの開始を発表しました。12月27日に可決されたガバナンス提案IIP-729の時点では開始時期が示されていませんでしたが、2日後にRPC、EVM JSON-RPC、faucetのエンドポイントが公開されています。ただしこれはテストネットであり、実験を続けるため毎日リセットされます。MetaMask、Keplr、Ledgerなど一般的なウォレットやハードウェアウォレットへの対応は「近日」とされており、当面は開発者ツールとコマンドラインからの利用が中心です。

署名にはNIST標準のML-DSA-65（公開鍵1,952バイト、署名3,309バイト、セキュリティカテゴリ3）が使われ、トークン化した実物資産の発行・移転、耐量子アカウントの生成と取引認可、ネイティブ取引基盤での注文、バリデータのコンセンサス認証の4領域で試せるとされています。

## 二重署名とアドレスを変えない鍵更新が設計の核

バリデータ側はCometBFTを拡張し、Ed25519とML-DSA-65の二重署名を行います。Injectiveによれば開始時点で全アクティブバリデータが二重署名を使っており、投票権の3分の2超が二重署名を採用していれば耐量子コンセンサスの条件を満たし、それ以下に落ちてもネットワーク自体は動き続けます。全バリデータの同時更新や協調停止を要しない設計で、IBCで接続する他チェーンは古典署名の検証を続けられるため、接続先の同時移行も不要と説明されています。

アカウント側では、アドレスと残高を保ったまま署名鍵を差し替えるrekeyingが導入され、古典署名と耐量子署名の両方を要求するハイブリッド構成も選べます。一方、EVMトランザクションの認証をML-DSAへどう統一するかは開発中の課題として残されており、mainnet移行戦略を記す研究論文は今後公開予定です。次の確認点は、その論文とmainnetの時期、そして二重署名の採用率が外部から検証できる形で示されるかどうかです。
