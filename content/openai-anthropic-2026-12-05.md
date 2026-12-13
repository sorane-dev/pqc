---
type: article
title: "OpenAIとAnthropic、自社のPQC移行を2027年上半期に前倒し"
description: "両社は重要システムをさらに前倒しし、米政府に報告した知見と公開済みの格子暗号研究を区別した。"
timestamp: '2026-12-05'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [ai, policy, operations]
sources:
  - resource: "https://openai.com/index/joint-statement-recent-advances-cryptography/"
    title: "OpenAI掲載の共同声明"
  - resource: "https://www.anthropic.com/news/joint-statement-cryptography"
    title: "Anthropic掲載の共同声明"
---

## 非公開のモデル評価で見つかった知見

OpenAIとAnthropicは共同声明で、未公開のモデルを試験する中で、インターネットを守る一部の現用暗号に関わる弱点を、別々に見つけたと説明しました。両社は米政府に報告し、12月2日の政府発表がこの知見に触れています。共同声明によると、対象は従来方式の数学的な前提に関連し、NISTのPQC標準とは数学的な基盤が異なります。

Anthropicが公表した格子暗号の論文は、この政府への非公開報告とは別の研究です。共同声明は、発見の詳細を限られた範囲で取り扱い、強力なモデルの管理や悪用対策も強化するとしています。

## 両社の移行目標は2027年上半期

発表では、数年先に置いていた自社システムのPQC移行を、2027年の上半期へ前倒しします。重要なシステムは、それより早く完了させる方針です。これは両社が自社システムについて示した工程で、製品単位や利用形態ごとの対応条件は、関連する製品の案内で確認します。

## サービス利用組織が確認できること

企業が両社のサービスを使っている場合は、利用するAPIや管理画面について、対応するクライアント、TLSの鍵交換が選ばれる範囲、外部のプロキシ経由で使う場合の条件を確認できます。自組織の台帳には、ベンダーが示す工程と、利用する経路で確認した日付・結果を残します。
