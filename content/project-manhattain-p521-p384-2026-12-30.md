---
type: article
title: "Project ManhattAIn、P-521とP-384でPollardのρ法を上回る見積もりを主張　手法と証明は未公開"
description: "Ethereum FoundationのAntonio Sanso氏は12月30日、Project ManhattAInの手法が現在の見積もりではP-521でPollardのρ法を「十分に上回り」、P-384でも僅差で上回ると発表した。ただし手法、論文、具体的なコストはいずれも未公開で、手法を明かさずに主張を検証できるLean 4のゼロ知識証明も用意できなかったと謝罪している。P-256はまだ上回っておらず、実用的な解読が可能になったという主張でもない。"
timestamp: '2026-12-30'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [crypto-research, ai, research]
sources:
  - resource: "https://www.theblock.co/news/ecosystems/2026-12-30-ethereum-researcher-says-ai-assisted-method-beats-standard-attack-on-two-elliptic-curves-withholds-details-458042"
    title: "Ethereum researcher says AI-assisted method beats standard attack on two elliptic curves, withholds details（The Block）"
---

## 主張の範囲　見積もりであり、実用解読ではない

Ethereum Foundationの研究者Antonio Sanso氏は12月30日、Project ManhattAInと名乗る研究グループの進捗をXで発表しました。同グループは学術研究者と組み、未公開のフロンティアAIモデルを使った暗号解析を試みているとされます。主張は、同グループの手法が現在の見積もりではP-521に対して楕円曲線離散対数問題の既知最良の汎用攻撃であるPollardのρ法を「十分に上回り」、P-384に対しても僅差で上回る、メモリ複雑度は時間複雑度より小さい、というものです。P-256については「もう少し作業すれば上回れるかもしれない」段階で、達成したとは主張していません。BitcoinやEthereumのウォレットが使うsecp256k1には言及がありません。

12月17日時点では、Sanso氏は同手法がPollardのρ法を上回るのは約2,104ビット以上の曲線だけと見積もっていました。今回の見積もりでは、その境界が384ビット未満まで下がったことになります。12月16日の研究論文が、行き詰まっていた問題の手がかりになったと説明されています。

## 検証材料はまだない　米政府が例外とした曲線と重なる

手法そのものは、安全上の含意を理由に公開されていません。論文も具体的な演算量も示されておらず、手法を明かさずに主張を検証できるようLean 4で形式化したゼロ知識証明を用意する計画も、実現できなかったとして謝罪しています。現時点で外部が確認できるのは、グループ自身の見積もりという主張だけです。Pollardのρ法を上回ることは、そのまま実用的な時間で鍵が回復できることを意味しません。

注目されるのは対象曲線の重なりです。同日に米政府が公表したフォローアップ共同声明は、P-384とP-521を加速移行の名指しから外し、NISTの移行表でも両曲線は2028年まで承認が残ります。今回の主張が正しくても、コストの絶対値が示されていない以上、その線引きを直ちに覆す材料にはなりません。一方で、「古典方式の中でマージンの大きい側」として残す曲線についても、攻撃コストの見積もりが動き得ることを示す一例ではあります。Sanso氏の主張が、Ethereum FoundationのJustin Drake氏が12月中旬に述べた未公開の攻撃と同じものかどうかは明言されていません。
