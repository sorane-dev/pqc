---
type: article
title: "Aptos、SLH-DSA署名を有効化：賛成100%で可決し同日実行、アカウント認証が対象"
description: "AptosのガバナンスProposal 208は2026年12月21日に賛成309,913,791.82 APT（100%）、反対0で可決し、同日15時22分UTCに実行されてSLH-DSA-SHA2-128s署名がメインネットで有効化されました。対象はアカウントの取引認証で、バリデータやコンセンサスの署名は含まれません。"
timestamp: '2026-12-21'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [digital-assets, migration, implementation]
sources:
  - resource: "https://governance.aptosfoundation.org/proposal/208?votesPage=0"
    title: "Aptos Governance「Enable SLH-DSA-SHA2-128s Signatures (AIP-137)」（Proposal 208）"
  - resource: "https://raw.githubusercontent.com/aptos-foundation/AIPs/main/aips/aip-137-post-quantum-aptos-accounts-via-slh-dsa-sha2-128s.md"
    title: "AIP-137「Post-quantum Aptos accounts via SLH-DSA-SHA2-128s signatures」"
---

AptosのガバナンスProposal 208「Enable SLH-DSA-SHA2-128s Signatures (AIP-137)」は、2026年12月18日から21日までの投票を終え、賛成309,913,791.82 APT（100%）、反対0 APTで可決しました。最低投票量300,000,000 APTの閾値も達成しました。提案の中身は、機能フラグ `slh_dsa_sha2_128s_signature`（107）を有効化してAIP-137を起動し、アカウントが[SLH-DSA](term-slh-dsa.md)-SHA2-128s署名で取引を認証できるようにすることです。可決後、提案は同日15時22分44秒UTCに実行され、6秒後に始まったエポック18442から有効になりました。Aptos Labsも同日に、AIP-137がメインネットで有効になったと発表しています。

AIP-137は、SLH-DSA-SHA2-128sをAptosアカウント向けの最初の耐量子署名方式として位置づけています。選定理由は保守性で、安全性の根拠をSHA2-256の安全性だけに置き、格子問題のような新しい仮定を持ち込まない点が強調されています。その代償はサイズと速度です。署名は7,856バイト、公開鍵は32バイトで、検証はEd25519の約5倍遅いとAIPは計測しています。効率を犠牲にしてでも仮定を増やさない、という割り切りがこの提案の性格です。

範囲の留保も重要です。対象はアカウントの取引認証であり、Aptos全体が耐量子化するわけではありません。バリデータやコンセンサスの署名はこの提案の対象外です。12月19日にメインネットでML-DSA-65を有効化したCantonと並べると、格子ベースとハッシュベースという異なる保守性の置き方で、ブロックチェーンの署名移行が本番のガバナンス判断に入ってきたことが見えます。有効化されても、ウォレットがこの選択肢を提供しなければ一般の利用者は切り替えられません。AIP-137ではCLI、インデクサー、開発者向け文書の対応が未完とされており、次に確認すべきはウォレットと開発者ツールの追随です。
