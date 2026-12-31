---
type: article
title: "Lido、leanXMSS移行計画を公表　LIP-46投票は2027年1月11日開始、DAO決定はまだ"
description: "Lidoのコントリビューターは12月28日、Core StakingのバリデータをBLSからハッシュベースのleanXMSSへ移す計画を研究フォーラムに公表した。第1段階のLIP-46はノードオペレーターが耐量子の鍵素材を登録できるようにするもので、DAO投票は2027年1月11日に始まる。ただし計画はコントリビューター提案でありDAO決定ではなく、Ethereum側の仕様も未確定で、切替フォークIzarの日付も未定である。"
timestamp: '2026-12-28'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [digital-assets, migration, operations, signatures]
sources:
  - resource: "https://research.lido.fi/t/lido-core-staking-pqai-plan/12348"
    title: "Lido Core Staking PQAI plan（Lido Governance）"
---

## 2段階の移行　登録はLIP-46、切替はIzar直前

Lidoのコントリビューターは12月28日、Core Stakingプロトコルの耐量子移行計画を研究フォーラムに公表しました。Ethereumがバリデータ署名をBLSからハッシュベースのleanXMSSへ替える方針に合わせ、Lidoのバリデータを2段階で移す内容です。第1段階のLIP-46は、ノードオペレーターが各バリデータのleanXMSS公開鍵とVRFルート（乱数用）を登録できるゲートウェイ等を追加するもので、DAO投票は2027年1月11日に始まります。同じ投票で、Community Staking Module（CSM）の0x01と0x02の両方について、新規オペレーター作成と鍵アップロードを無期限に止める案も含まれます。第2段階のコアアップグレードは、切替フォークIzarの数時間前に実行され、leanXMSS鍵をステーキングモジュールへ取り込むLIP-49、耐量子デポジットのLIP-50などを含みます。stETH保有者は何もする必要がないとされています。対象はCore Stakingのみで、stVaultsは別計画です。

計画は冒頭で、コントリビューターの提案であってDAOの決定ではないこと、LIP-46とコアアップグレードのそれぞれにDAO投票が要ること、Ethereumのコンセンサス層・実行層の仕様が未確定で計画も仕様変更に合わせて調整されることを明記しています。Izarは2027年第1〜第2四半期が目標とされますが、日付は未定です。

## モジュールごとに行き先が分かれる　未登録はexit

移行の負担はモジュールごとに異なります。CSMとCurated Module v2（CMv2）のバリデータは鍵素材を登録しますが、Curated Module v1（CMv1）はCMv2へ統合するかexitし、Simple DVT Module（SDVT）は全バリデータがexitする計画で、どちらもIzarの1か月前のデポジット締切までに空にする必要があります。登録はIzarの約18日前に閉じ、未登録のままIzarを迎えたバリデータはexitし、ステークは約73日間、報酬なしでロックされます。CMv2ではフォーク時の統合で1バリデータあたり最大8,192 ETHまで集約する想定です。

Ethereum側で次期Izarの主軸にPQ Orbitが採用された直後に、最大級のステーキング事業者が自らのモジュール整理まで含めた移行手順を示した点が今回の材料です。ただし投票、仕様確定、Izarの日付という前提が三つとも残っており、計画の期限はすべてIzarから逆算される形になっています。
