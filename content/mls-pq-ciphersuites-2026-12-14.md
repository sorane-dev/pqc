---
type: article
title: "MLSの耐量子スイート、Last Callを終えてIESG審査中：「推奨」の意味が論点に"
description: "グループメッセージングの標準MLSに耐量子暗号スイートを追加するIETFドラフトは、12月3日にLast Callを終え、17日のIESGテレチャットを前に審査中です。残るDISCUSSは、純粋な耐量子スイートまで「Recommended」とする理由を本文に明記せよ、というものです。"
timestamp: '2026-12-14'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [policy, key-exchange]
sources:
  - resource: "https://datatracker.ietf.org/doc/draft-ietf-mls-pq-ciphersuites/"
    title: "IETF Datatracker・draft-ietf-mls-pq-ciphersuites"
  - resource: "https://mailarchive.ietf.org/arch/msg/mls/NXZV9MLBV7O_Xjyl4COn9-lc-Fs/"
    title: "MLSメーリングリスト・DISCUSSへの著者回答"
---

## ドラフトの現在地

draft-ietf-mls-pq-ciphersuites-08（著者Rohan Mahy氏、Richard Barnes氏、11月18日投稿）は、MLS（RFC 9420）に[ML-KEM](term-ml-kem.md)を使う11の暗号スイートを追加する提案で、Proposed Standardを目指しています。11月19日にIETF Last Call入りし、12月3日に締め切られ、現在はIESG Evaluationの段階です。12月17日のIESGテレチャットの議題に載っており、コードポイント（0x0010〜0x0017、0x0020〜0x0022）はまだ割り当て申請の段階です。

著者のRohan Mahy氏は、MLSの発起者の一つであるWireでMLS実装を率いた経歴を持ち、2023年にはハイブリッド鍵交換の個人ドラフトを提出しています。Richard Barnes氏はMLS（RFC 9420）自体の共著者で、Ciscoのコラボレーション部門に在籍しました。MLSの主な配備先は企業・政府向けのセキュアメッセージングとコラボレーション製品であり、純粋な耐量子スイートの想定利用者として挙げられた[CNSA 2.0](term-cnsa-2.md)準拠組織は、その顧客層と重なります。

スイートの内訳がこの話の核心です。最初の8つは鍵交換をML-KEM（単体またはX25519／P-256／P-384とのハイブリッド）に替えますが、署名は古典方式のままです。残り3つは[ML-DSA](term-ml-dsa.md)署名まで含みます。ドラフト自身のセキュリティ考察も、前者は秘匿性を量子計算機から守っても真正性は守らないので「完全な耐量子」には届かないと明記しています。

## DISCUSSの論点：「Recommended」とは何か

12月8日、Internetエリア担当のÉric Vyncke氏がDISCUSSを出しました。TLSワーキンググループの文書ではML-KEM単体やML-DSAは推奨（recommended=Y）になっていないのに、このドラフトでは純粋な耐量子スイートを含む全スイートが推奨になっている。その違いの理由を本文に書くべきだ、という指摘です。Vyncke氏自身は推奨フラグ自体に反対しているのではなく、説明を求めています。

著者のMahy氏は同日に回答し、ワーキンググループの合意は全会一致だったこと、純粋な耐量子スイートはAmortized PQ MLS Combiner（別のドラフト）や、CNSA 2.0に従う組織（米政府、国際的な金融機関など）に有用であることを挙げました。Vyncke氏はそれを受け入れつつ、本文に明示するよう求め、別のエリアディレクターも「どの配備にどのスイート群が向くか」の段落を求めています。12月11日には著者が第2節を書き直すプルリクエストを提示し、ハイブリッドを好む配備が多い一方、純粋な耐量子スイートを好む配備もある旨を明記する文案を示しました。

## 読み手への含意

この応酬は、移行期の「推奨」の意味をよく表しています。ハイブリッドは古典方式の安全性を保険として残す選択であり、純粋な耐量子はCNSA 2.0のように方針で決める組織の選択です。どちらが正しいかではなく、適用範囲（applicability）を文書に書くことが標準化の仕事だ、というのがIESG側の要求でした。

MLSを使う製品やライブラリを評価する際は、スイート番号だけでなく、署名まで耐量子化されているか、秘匿性のみかを確認する必要があります。17日のテレチャットでDISCUSSが解消されるか、改訂版が出るかを見届ける段階です。

## 追記（2026年12月17日）：テレチャットは2027年1月7日へ延期

12月14日、IESGの状態は「IESG Evaluation - Defer」に変わり、12月17日予定だったテレチャットは2027年1月7日へ延期されました。同日、Mohamed Boucadair氏が新たなDISCUSSを出しています。耐量子方式の採用がプロトコル運用に与える影響（メッセージサイズ、検証計算の遅延、グループ内全ノードの後方互換性など）が文書に書かれていないため、Operational Considerations節などで説明するよう求めるものです。既存グループは暗号スイートをその場で切り替えられず再初期化が必要な点も、運用上の論点として挙がっています。

つまり論点は「Recommendedの説明」から「運用影響の説明」へ広がりました。次回テレチャットは2027年1月7日です。
