---
type: article
title: "DGIST、HQC実装のサイドチャネル脆弱性を発表：対策が再送攻撃の成功率をほぼ0%から100%に"
description: "韓国のDGISTは12月14日、マイクロコントローラー上のHQC復号時の消費電力からセッション鍵が漏れること、さらに既存の対策「コードワードマスキング」を有効化すると再送攻撃の成功率がほぼ0%から100%に上がることを実証したと発表しました。ASIACRYPT 2026で発表済みの研究です。"
timestamp: '2026-12-14'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [research, implementation]
sources:
  - resource: "https://dongascience.com/en/news/81398"
    title: "DongA Science「DGIST reveals critical vulnerabilities in NIST HQC post-quantum cryptography」（2026年12月14日）"
  - resource: "https://eprint.iacr.org/2026/071"
    title: "IACR ePrint 2026/071「Codeword Masking Can Be Harmful Under Replay Attacks on HQC」"
---

韓国の大邱慶北科学技術院（DGIST）は12月14日、電気電子コンピューター工学科のキム・ヨンシク教授チームが、[HQC](term-hqc.md)を実機チップに実装した際の脆弱性を発見したと発表しました。研究は暗号分野の国際会議ASIACRYPT 2026に採択され、12月8日に香港で発表されています。

発見は2点です。第一に、小型半導体チップ上でHQCの復号計算を行う際の消費電力の微妙な変化から、通信を守るセッション鍵が漏れることが分かりました。データを分割して隠す既存の保護手法を適用しても漏洩は起きたとされています。

第二に、防御策自体が攻撃を助ける場合があることです。CRYPTO 2025で提案された最新の保護手法「コードワードマスキング」を実機で評価したところ、対策なしでは成功率がほぼ0%だった攻撃が、対策を有効化すると成功するようになりました。計算に混ぜるランダムなダミー値が、電力信号から秘密情報を推定する手がかりになっていたという結果です。「100%」は同一暗号文を再送する攻撃条件の下での数値です。

これはHQCの数学的な安全性ではなく、実装と対策の組み合わせの問題です。研究チームは、理論検証を通過した標準方式でも、実配備環境での再検証がなければ重大な事故につながり得ると指摘しています。
