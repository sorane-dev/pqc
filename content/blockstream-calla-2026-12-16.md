---
type: article
title: "Blockstream、耐量子の秘匿資産方式CALLAを発表：30人への支払いを47KB未満に、ただし本番投入は仕様とテストベクタ待ち"
description: "Blockstream Researchは2026年12月16日、Liquidの秘匿資産（金額と資産種別を隠す仕組み）を耐量子化する研究方式CALLAを発表しました。格子ベースの構成で、30人への支払い取引は47KB未満、検証は20ミリ秒未満と報告されています。技術論文とLean 4による核心部の機械検証が公開されていますが、本番投入には完全な技術仕様、パラメータ、テストベクタがまだ必要です。"
timestamp: '2026-12-16'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [digital-assets, bitcoin, crypto-research]
sources:
  - resource: "https://blog.blockstream.com/post-quantum-confidential-assets-for-liquid-introducing-calla"
    title: "Blockstream公式ブログ「Post-Quantum Confidential Assets for Liquid: Introducing CALLA」（2026年12月16日）"
  - resource: "https://github.com/BlockstreamResearch/calla"
    title: "BlockstreamResearch「calla」リポジトリ（論文とLean 4形式化）"
---

Blockstream Researchは2026年12月16日、Liquidで使われている秘匿資産の仕組みを耐量子化する研究方式CALLAを発表しました。秘匿資産は取引金額と資産種別を外部から隠す仕組みですが、現在Liquidに配備されている方式は量子耐性がなく、十分な量子コンピュータが現れればコミットメント（金額を封入する「封筒」）を別の金額へ開封して資産供給を密かに膨らませる攻撃が可能になると同社は説明しています。CALLAはその封筒と正当性証明の置き換え候補です。

## 封筒は241バイト、30人への支払いは47KB未満

CALLAは格子ベースの構成で、既存の耐量子設計より2〜25倍小さいと報告されています。封筒にあたるコミットメントは241バイトで、従来の耐量子方式で約4KB、現行Liquid方式で33バイトという比較が示されています。1入力2出力の取引は16.3KBで検証は約4ミリ秒、30人への支払いは47KB未満で検証20ミリ秒未満です。比較対象の現行Liquid方式は同じ30人への支払いで130KB超、検証約60ミリ秒とされています。複数資産に対応する耐量子のUTXO型プライバシー方式としては、知る限り初めてだという主張も付いています。

技術論文はCryptology ePrint Archiveで公開され、核心部の安全性証明はLean 4で機械検証された形式化がGitHubで公開されています。格子仮定への最近の暗号解析の進展については、適切なパラメータ選択のもとでは実用上の影響はないという同社の評価も示されています。

## 研究発表であり、配備ではない

留保として、CALLAはまだ研究段階であり、Liquidへの配備や活性化の時期は示されていません。本番投入には、具体的なパラメータセットを含む完全な技術仕様、テストベクタ、仕様と実装の安全性・正当性に対するさらなる機械検証が必要だと同社自身が述べています。署名層の耐量子化が進んでも、金額と資産種別を隠す秘匿層が古典暗号のままでは供給量の健全性が保てないという問題設定自体は、秘匿取引を持つネットワーク全般に共通します。CALLAの数値は自社報告のベンチマークであり、第三者による再現と、仕様確定後のパラメータ選択が次の確認点になります。
