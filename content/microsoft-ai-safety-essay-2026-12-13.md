---
type: article
title: "MicrosoftのAI安全エッセイを読む：暗号解読を「法で扱いを定める能力」に置く提案"
description: "12月8日のブラッド・スミスのエッセイと白書は、暗号解読能力への法的制限、政府による公開前評価、クラウド事業者のKYCなど5項目を提案した。OpenAI、Anthropic、Googleの立ち位置と比べて読む。"
timestamp: '2026-12-13'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約と論評です。
tags: ["AIと暗号", "標準・方針"]
sources:
  - resource: "https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/"
    title: "Microsoft公式ブログ・AI safety can't wait"
  - resource: "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/AI-Safety-Cant-Wait.pdf"
    title: "MicrosoftのAI安全に関する白書"
  - resource: "https://openai.com/index/joint-statement-recent-advances-cryptography/"
    title: "OpenAI・Anthropic共同声明（12月5日）"
  - resource: "https://www.anthropic.com/legal/aup"
    title: "Anthropic利用ポリシー（12月8日発効）"
  - resource: "https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now"
    title: "Google CloudのPQC移行ガイド"
---

## エッセイの主張：5つの提案

Microsoft副会長ブラッド・スミスが12月8日に公表したエッセイ「AI safety can't wait」と白書は、2027年上半期に米議会が包括的なAI安全法制を成立させるよう求め、5項目を提案しています。

1. 最も危険なAI能力の開発と利用に法的制限を置く
2. 先端モデルに政府評価を含む安全規制を導入し、危険と判断されれば公開を止める権限を政府に与える
3. クラウド事業者に顧客確認（KYC）を義務付け、悪用防止にエコシステム全体を動員する
4. 社会のレジリエンスとAIインシデント対応能力を築く
5. 国際協力を強める

暗号はこの提案の中心例です。スミスは、一般的な数学の進歩は奨励してよいが「暗号を破るために設計されたAIアプリケーションを民間が配備する能力には明確な制限が要る」と述べ、放射性同位体や病原体のように、扱える主体と条件を法で定める領域に暗号解読能力を置くべきだと主張します。量子計算機による解読期限がAIで前倒しされ、[PQC](term-pqc.md)すら将来はAIに屈する可能性にも触れています。無制限の計算資源による自律的な再帰的自己改善も、同じく「制限の外」に置くべきものとして挙げられています。

## OpenAI・Anthropicとの違い：当事者の自己規制か、立法の要求か

12月5日にOpenAIとAnthropicが共同声明で示したのは、未公開モデルの評価で現用暗号の弱点を見つけ、政府に報告し、自社の[PQC移行](term-crypto-agility.md)を2027年上半期へ前倒しする、という当事者としての対応でした。Anthropicは同月8日発効の利用ポリシーで、実運用の暗号を破る手法の開発を利用規約上も制限しています。いずれも「自分たちのモデルと利用者をどう律するか」の話です。

Microsoftの提案は一段外側にあります。自社のモデル管理ではなく、議会による立法、政府の公開停止権限、クラウド事業者へのKYC義務付けという、業界全体に効く制度設計を求めるものです。エッセイは自主規制だけでは公衆の信頼は保てないと明言し、航空機の型式証明を引き合いに出して、政府評価のない先端モデル公開を「政府の確認なしに新型機を飛ばす」ことに例えています。

この違いには立ち位置の差も映ります。OpenAIとAnthropicは発見の当事者であり、まず自社の移行と開示の線引きを示す必要がありました。Microsoftはモデル開発競争の当事者であると同時に、クラウドとOSの事業者として「配備と悪用防止のインフラ」を握る側でもあります。

その分、提案にはMicrosoft自身の利害も重なります。KYCの提案は、負担を小規模事業者から大手クラウドへ移す設計だとエッセイ自身が説明しており、自社の既存の統制（Microsoft Foundryのリスク比例型コントロール）をモデルとして提示しています。顧客確認や輸出管理の実務を既に持つ事業者にとって、規制は追加費用であると同時に、対応能力そのものが競争上の堀にもなります。政府評価の制度化も、評価を受ける側の規模が大きいほど相対的な負担は軽くなりがちです。

もっとも、エッセイはこの点に無自覚ではありません。規制の乗っ取り（regulatory capture）の危険を自ら挙げ、透明なルールと独立した司法による歯止めを説き、政府評価の対象を真の先端モデルに限ってオープンウェイトの開発者を巻き込まないよう線を引いています。利害と公共性が同居する提案として読むのが正確で、どちらか一方だけで切り捨てる材料にはなりません。

## Googleとの違い：移行の実装支援に寄る

Googleの12月の発信は、ChromeのP-256 CA信頼停止（2027年3月15日）やGoogle Cloudの移行ガイドのように、期限と手順を示して移行を前に進める実務型です。暗号研究の制限や政府評価への言及は、少なくとも公開文書では前面に出ていません。

並べると、OpenAI・Anthropicは「発見者としての自己対応」、Googleは「移行の実装と期限設定」、Microsoftは「制度そのものの立法要求」という三つの軸が見えます。暗号移行を進める側から見れば、どれも移行加速には資しますが、Microsoft案が実現すれば、暗号研究にAIを使う行為自体の可否が法の対象になり、防御側の研究や評価の自由度にも影響し得ます。

## 読み手への含意

エッセイは政策提言であり、現時点で法制化されたものではありません。ただし、暗号解読能力を「民間が自由に配備してよい能力」から外す議論が、大手事業者の公式文書で明示された点は記録に値します。移行計画の前提としては、期限の前倒し要因としてAIを数えることに加え、将来の規制が自組織の暗号研究・評価業務にどう及ぶかも、監視項目に入れておく価値があります。
