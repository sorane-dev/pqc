---
type: article
title: "Ethereum、次期Izarの主軸にPQ Orbitを採用　署名集約を待たず、finalityを担う範囲を絞る"
description: "EthereumのAll Core Devs Consensus #194は12月22日、次期アップグレードIzarの主軸にPQ Orbit（EIP-8558、ドラフト）を採用した。バリデータ署名をBLSからハッシュベースのXMSSへ替える一方、署名集約の完成を待たないため、毎エポック証明に参加するバリデータを制限し、justification／finalization／fork choiceに数えるのは実効残高の大きいcoreだけにする。Izarのmainnet時期と最終パラメータは未定で、12月28日にorb-devnet-1が開始した。"
timestamp: '2026-12-22'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [implementation, operations, migration]
sources:
  - resource: "https://pq.ethereum.org/plan/"
    title: "Ethereum post-quantum roadmap（pq.ethereum.org）"
  - resource: "https://raw.githubusercontent.com/ethereum/EIPs/refs/pull/12904/head/EIPS/eip-8558.md"
    title: "EIP-8558: Post-Quantum Orbit Consensus（ドラフト）"
---

## 集約を待たない代わりに、証明する側を絞る

EthereumのAll Core Devs Consensus（ACDC）#194は12月22日、次期アップグレードIzarの主軸にPQ Orbitを採用しました。仕様はEIP-8558としてドラフト段階にあります。バリデータ署名を現在のBLSから、ハッシュベースのXMSSへ替える設計です。

XMSS署名は1,894バイトあり、BLSのようにそのまま集約できません。数十万のバリデータが毎エポック署名をブロックに載せる形は成り立たないため、本来はleanVMによる証明集約が前提でした。PQ Orbitはその完成を待たず、毎エポック証明に参加するバリデータの数を制限して、署名をブロックに直接載せる中間設計です。leanVMが集約できるようになった後のフォークで、全バリデータの証明に戻すことが想定されています。

## coreだけがfinalityを担い、orbitは報酬のみ

ドラフト案では、証明に参加するのは2層です。実効残高の大きい最大6,144件のcoreと、残りから毎エポック抽選される最大2,048件のorbitです。justification、finalization、fork choiceに数えられるのはcoreの票だけで、orbitの証明はブロックに含まれ報酬対象にはなりますが、finalityの重みを持ちません。数値は暫定で、提案側の例には7,000／1,000という配分もあります。実効残高の上限も8,192 ETHまで引き上げられる案で、より多くのステークをcoreに収める方向です。

つまり対象範囲はコンセンサス全体に及ぶ代わりに、finalityを支える経済的安全性と参加の広さが一時的に痩せる交換条件が、設計として明示されています。ブロック提案者はcore外からも選ばれます。

## 時期は未定　devnetはgenesisから有効な状態で開始

Izarのmainnet時期は未定で、最終パラメータも開いたままです。Izarの約1,000エポック（約4日）前に鍵登録を止める準備フォークを行うことも合意されており、未登録のバリデータはフォーク時にexitする設計です。

12月28日に開始したorb-devnet-1は、genesisからPQ Orbitが有効な状態でネットワークデータを集めるもので、現行からIzarへの遷移自体の検証は後続のdevnetに残ります。採用が決まったことと、移行の経路が検証済みであることは、まだ別の段階です。
