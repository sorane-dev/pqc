---
type: article
title: Cloudflareが暗号研究の影響とPQC移行方針を説明
description: "Cloudflareは最近の暗号研究の報告を受け、PQCへの移行を続ける方針を示した。"
timestamp: '2026-12-01'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [tls, cloudflare, research, policy, crypto-research]
sources:
  - resource: https://blog.cloudflare.com/pq-is-still-safe/
    title: Cloudflareの2026年12月1日の説明
---

## 研究報告に対するCloudflareの評価

Cloudflareは12月1日、Anthropicが11月30日に公表した格子暗号関連の研究について、実用のパラメーターで稼働するML-KEM・ML-DSAに直ちに影響する結果ではないとの見方を示しました。発表が扱うのは、数学上の問題を解く手法についての理論上の進展です。Cloudflareは、理論上の改善と実際の暗号で問題を解くために必要な計算資源を見比べたうえで、PQCの展開を続けるとしています。

## 公表済みの導入実績が指す範囲

同社は2019年から移行に取り組み、2022年にWebサイトやAPIに耐量子の通信を展開したと説明しています。12月1日の発表時点では、利用者からCloudflareへの人間のトラフィックの73%で耐量子の暗号化が使われたとしています。これは同社が観測した通信区間の集計値で、個別サイトではクライアントの対応と接続時の選択結果を確認できます。

## サイトの暗号構成に当てはめる

Cloudflareを通すサイトでは、利用者からCloudflare、Cloudflareからオリジンの二つの通信区間があります。各区間の鍵交換と、ピアを認証する証明書・署名は別々に点検します。例えば利用者側でハイブリッド鍵交換が選ばれた場合も、背後の接続については、その区間の設定や観測ログを参照します。

移行の時期や製品側の対応については、同社が後日発表した[2027年に向けた計画](cloudflare-2026-12-03.html)と、[プロキシ配下での移行手順](cloudflare-2026-12-11.html)で確認できます。
