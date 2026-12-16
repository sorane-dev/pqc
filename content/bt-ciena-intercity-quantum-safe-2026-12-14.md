---
type: article
title: "BT、マンチェスター―クロイドン510kmに英国初の都市間量子安全接続：ML-KEMで物理層暗号化"
description: "英国BTは12月14日、マンチェスターとロンドン南部のクロイドンを結ぶ510kmの光ファイバー区間で、英国初の都市間量子安全接続を開通したと発表しました。CienaのWaveserverによる物理層（レイヤー1）暗号化に、NIST標準のML-KEMを使います。"
timestamp: '2026-12-14'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [operations, key-exchange]
sources:
  - resource: "https://newsroom.bt.com/bt-strengthens-cyber-resilience-by-delivering-the-uks-first-intercity-quantum-safe-connectivity-with-ciena/"
    title: "BT公式発表（2026年12月14日）"
---

## 何が開通したか

BTは12月14日、固定網のマンチェスター―クロイドン間510kmの光ファイバー区間で、英国初の都市間量子安全接続を開通したと発表しました。CienaのWaveserverが高速な物理層（レイヤー1）暗号化を行い、鍵確立にはNIST標準の[ML-KEM](term-ml-kem.md)（FIPS 203）を使います。BTはこの接続を試行（trial）と位置づけており、顧客トラフィックが載っているかどうかや、商用サービスの価格・開始時期は公表していません。

狙いは[「今収穫して後で解読する」（HNDL）](term-hndl.md)攻撃への備えです。BT固定網部門のPeter Bell氏は、暗号解読可能な量子計算機はまだ存在しない一方、暗号文を今盗んで将来解読する攻撃には既にさらされていると述べ、英国NCSCが2028年までに[耐量子暗号](term-pqc.md)（PQC）の発見と移行計画の策定を求めていることに触れています。

## 含意

これはQKD（量子鍵配送）ではなく、通常の光ファイバー上でPQCの数学を使う方式です。BTは以前からロンドン市内の量子安全メトロ網の商用試行などQKD側の実証も行ってきましたが、都市間区間ではML-KEMによる物理層暗号化を選んだ形です。クラウドやAI施設間の接続、金融向け低遅延接続、公共サービスや重要インフラの接続への展開を想定するとしています。

物理層で暗号化すると、上位のTLSやアプリケーションが未対応でも区間内の盗聴に対しては一括で守れる一方、守れるのはその区間だけであり、終端装置の鍵管理や区間外の経路は別途の対策が要ります。試行から商用化へ進むか、他区間へ広がるかが次の確認点です。
