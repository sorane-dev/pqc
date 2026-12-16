---
type: article
title: "EUのPQC研究5件は「解読・実装・プロトコル」の3層投資：Horizon Europeで2026年秋に始動"
description: "Horizon Europeで2026年秋、耐量子暗号（PQC）に関する研究プロジェクト5件が相次いで始動しました。各件およそ300万ユーロ規模で、暗号方式そのものの安全性評価から、攻撃に耐える実装、通信プロトコルとIoTライフサイクルへの組み込みまでを分担しています。"
timestamp: '2026-12-16'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [eu, research, migration]
sources:
  - resource: "https://pqc-scan.eu/"
    title: "PQC-SCAN公式サイト"
  - resource: "https://cordis.europa.eu/project/id/101308625"
    title: "CORDIS「EQUIP」プロジェクト概要"
  - resource: "https://www.hipeac.net/network/projects/7321/quasar/"
    title: "HiPEAC「QUASAR」プロジェクト紹介"
  - resource: "https://cordis.europa.eu/project/id/101308675"
    title: "CORDIS「QuantumShield」プロジェクト概要"
  - resource: "https://www.ekinops.com/news/technologies/ekinops-selected-for-european-horizon-quantumshield-project"
    title: "Ekinops「QuantumShield採択発表」（2026年12月2日）"
  - resource: "https://cordis.europa.eu/project/id/101309727"
    title: "CORDIS「PQ-LIFE」プロジェクト概要"
---

## 3層に分かれた研究投資

最下層を担うPQC-SCANは、格子・符号・多変数・同種写像に基づく方式を、古典攻撃と量子攻撃の両面から評価します。SIKEやRainbowのように標準化候補が破られた経験を踏まえ、パラメータ推奨、公開チャレンジ、オープンソースの安全性評価ツールを整備する計画です。

実装層にはEQUIPとQUASARがあります。EQUIPは組み込み機器、FPGA、CPUなど幅広いプラットフォームで、安全で効率的なPQC実装と、EUの認証制度に接続する試験手法を開発します。QUASARはRISC-Vに絞り、ハードウェアとソフトウェアの協調設計、AIによる漏洩検出、耐故障性のある乱数生成などを扱います。どちらも、数学的に安全な方式でも実装から鍵が漏れる問題を正面から扱っています。

プロトコル層のQuantumShieldは、通信事業者とクラウドの管理・認証・経路制御を対象に、SNMPv3、OPAQUE、BGPsecの耐量子化を進めます。PQ-LIFEはIoT機器の導入から廃棄までの全期間を対象とし、軽量プロトコルの形式検証、オープンソース実装、既存IoT基盤からの移行方法まで含めています。

## 移行期限とは別の時間軸

これらは、すぐに製品へ入る移行措置ではありません。期間はいずれもおよそ3年で、主要な成果は2027年から2029年にかけて出てきます。EQUIPの実証目標もTRL4です。

それでも意味があるのは、EUが移行期限や調達要件だけでなく、その前提になる評価能力、実装技術、標準化へ持ち込む材料を同時に育てている点です。大学だけでなく、IBM Research、PQShield、NXP、Siemens、Orange、Ekinopsなど産業側も参加しており、研究成果を認証、標準、製品へ接続する経路が最初から組み込まれています。

PQC移行は、標準化された算法へ置き換えれば終わる話ではありません。方式の安全性を継続的に疑い、実装攻撃に耐え、既存プロトコルと機器の寿命の中で運用できる形にする必要があります。EUの5件は、その不足しがちな中間層への投資として読むことができます。
