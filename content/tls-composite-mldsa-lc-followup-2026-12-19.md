---
type: article
title: "争点は複合方式からP-256の格付けへ：TLS複合ML-DSA、締切を過ぎても続くラストコール"
description: "TLS複合ML-DSA案のWGラストコールは12月18日の締切を過ぎても結果未確定で、議論は続いています。焦点は複合方式そのものから、従来成分、とりわけP-256を新規仕様に載せてよいかという格付けの問題へ移りました。"
timestamp: '2026-12-19'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [technical-guides, tls, signatures, standards, pki]
sources:
  - resource: "https://datatracker.ietf.org/doc/draft-ietf-tls-composite-mldsa/history/"
    title: "Datatracker: draft-ietf-tls-composite-mldsa 履歴（2026年12月20日確認）"
  - resource: "https://mailarchive.ietf.org/arch/msg/tls/rzjrApQjCUEhb-RnVHaP5WOrWP0/"
    title: "TLS ML: Tanja Lange氏の公表支持（2026年12月18日）"
  - resource: "https://mailarchive.ietf.org/arch/msg/tls/pQr7hUXwSUJlB8Rb6ohA1RBC23g/"
    title: "TLS ML: Chase Abbott氏の-01修正要求（2026年12月18日）"
  - resource: "https://mailarchive.ietf.org/arch/msg/tls/y7qqGrbzdq3ZS9mXU4JgVkEfvcE/"
    title: "TLS ML: Peter C氏の3GPP参照への疑問（2026年12月18日）"
  - resource: "https://mailarchive.ietf.org/arch/msg/tls/sucOAZaxh6WC-_LAhG8Yc71GQdg/"
    title: "TLS ML: Olivier Sanders氏の3GPP Phase 2に関する応答（2026年12月18日）"
  - resource: "https://mailarchive.ietf.org/arch/msg/tls/u7DA1TeY5wRG8KGIbApGSWEI4LY/"
    title: "TLS ML: Dimitri Ledkov氏の現状公表支持（2026年12月19日）"
  - resource: "https://mailarchive.ietf.org/arch/msg/tls/ahz-yHNFRgGhYBEjzhAoatlSSTM/"
    title: "TLS ML: 著者tirumal reddy氏の反論（2026年12月19日）"
  - resource: "https://mailarchive.ietf.org/arch/msg/tls/dVD0dc16zUbkIQqMd8oQNM8HtRU/"
    title: "TLS ML: John Mattsson氏の曲線基準厳格化（2026年12月19日）"
  - resource: "https://mailarchive.ietf.org/arch/msg/tls/zXeDjF7hi_AEgCIK3ZvvUbj4fpw/"
    title: "TLS ML: Rich Salz氏のP-256非推奨表示要求（2026年12月19日）"
  - resource: "https://mailarchive.ietf.org/arch/msg/tls/JqIuNjXJok9Qk1pwifC9toy65jg/"
    title: "TLS ML: John Mattsson氏によるBSIテキスト紹介（2026年12月19日）"
---

## 締切を過ぎても、判定は出ていない

[前回の記事](tls-composite-mldsa-2026-12-16.md)で紹介した[複合ML-DSA](term-composite-ml-dsa.md)案（draft-ietf-tls-composite-mldsa-00）のWGラストコールは、2026年12月18日に締め切られました。しかし12月20日時点で、Datatrackerの状態は-00／In WG Last Callのままで、議長による結果・合意判定、改訂版-01、IESGへの送付はいずれも出ていません。締切日の12月18日だけで16件、翌19日にも賛否の投稿が続き、議論は締切の外側へはみ出しています。

面白いのは、争点が動いたことです。前回の構図は「標準化が先か、配備が先か」、つまり運用経験の前に方式を増やすべきかどうかでした。締切前後の議論では、複合方式そのものの是非よりも、その従来成分、とりわけP-256を新規仕様に載せてよいかという格付けの問題が前面に出ています。背景には、IETF 127（11月）の後に相次いだ、楕円曲線の安全性評価を見直す勧告類があります。

## 12月18日：支持、削減要求、3GPPの参照範囲

締切日の投稿で目立ったのは三つです。

第一に、暗号研究者のTanja Lange氏（アイントホーフェン工科大学）が公表を支持しました。新たな暗号解析の結果を踏まえれば、量子攻撃に耐えうる方式を取り込むことと、配備済みの従来方式を成分として残すことの双方が、これまで以上に重要だという主張です。何が破れたかについての憶測を根拠に安全策を外すべきではなく、ECCやRSAの除去にも賛成しない。ハッシュベース署名でも複合形式を好むとし、翌日の補足では、その理由は主に実装誤りへの備えだと説明しています。

第二に、Chase Abbott氏（F5）が、-00の現状公表への反対を、-01への具体的な修正要求として整理しました。要求は三点です。残す各方式に提案者を明示し、提案者のいない4方式を落とすこと。いま並立している三つの短縮リスト、すなわち著者側の6方式、Christopher Wood氏の6方式、3GPPの9方式（必須1＋推奨8）を、各項目の理由付きで一つのリストに整合させること。そしてP-256、Ed25519、RSA-2048を使う6つの組み合わせを、IETF 127以降の勧告類に照らして再検討し、65-P256と65-Ed25519については3GPPに確認することです。16方式すべてに共通する項目は三リストのどこにもなく、どのリストにも入っていない方式が4つある、という棚卸しが添えられています。出荷した方式は後で必ず非推奨化の手続きも要るのだから、最初は最少にすべきだ、というのが理屈です。

第三に、3GPPがこの文書を必要としているのか、という参照範囲の応酬がありました。Peter C氏（英NCSC）は、TS 33.310に複合ML-DSA証明書を追加する変更要求はRFC 10073経由で参照しており、このドラフト自体は引用していない、と指摘しました。コードポイントと、IANAからリンクされる恒久的で公開の仕様としての-00があれば足りるのではないか、という疑問です。これに対してOlivier Sanders氏（Orange）は、TLSプロファイルを扱うのはTS 33.210の側で、現行の3GPP移行作業（Phase 1）はTLS認証を対象に含めておらず、関連標準の成熟を待って後段で定めることになっている、と応じました。RFCとして公表されればPhase 2の加速に明らかに役立つ、という主張です。「需要は既にある」という推進論の根拠の一つが、現行仕様の参照ではなく次期作業の加速に置き直された形です。

## 12月19日：P-256をめぐる三つの立場

翌日、論点はP-256の格付けに収斂しました。立場は大きく三つに分かれます。

現状維持の側では、Dimitri Ledkov氏（Chainguard）が、現状のまま全複合方式の公表を支持し、自ら全方式を実装してFIPS検証に通す意向を表明しました。方式を落として後で戻す誤りを繰り返すな、というのが主張で、RSA-PKCS#1 v1.5やP-256を残すよう求めています。過去にPKCS#1を早まって落とし、ハードウェアトークンの更新が間に合わず戻す羽目になったこと、brainpool曲線の登録遅れが相互運用の問題を起こしたことが実例として挙げられています。どの組み合わせがどの順序で弱くなるか分からない以上、選択肢を手元に残すこと自体に価値がある、という[暗号アジリティ](term-crypto-agility.md)の議論です。

著者のtirumal reddy氏（Nokia）は、IETF 127でリスト削減を提案したが合意は得られなかった、と応じています。従来成分はいずれもTLS 1.3でRecommended=Yと表示された署名方式であり、破られれば単独方式もそれを使う複合方式も非推奨化しなければならない、という整理です。つまり格付けは既存の登録簿に従う、という立場です。

これに対して、格付け自体を変えよという側がいます。John Mattsson氏（Ericsson）は、リスト削減が見送られたのは、ペアリング系ECCを破る攻撃やECDLPの計算量評価の見直しが、ECC全体への信頼を揺るがす前のことだ、と反論しました。新規仕様で検討できるECCはX448、Ed448、P-521のみで、P-384はそれらを定めていないプロトコルでの短期解にとどまる。単独で推奨されない曲線は、新規仕様のハイブリッドにも使うべきではない、という基準です。Rich Salz氏（Akamai）は、初めて立場を明示し、P-256がD（非推奨）と表示されるまで反対だ、と述べました。新事実で再考できないならやめるべきで、これはまだ変更できる作成中の文書だ、という主張です。

背景として、Mattsson氏は別スレッドでドイツBSIの12月18日付テキストを紹介しています。同氏の要約によれば、BSIは、公表された攻撃は現状では差し迫った脅威ではないとしつつ、256ビットおよび384ビット曲線の安全性が120ビットを下回りうるとし、速やかなPQC移行を勧告しています。直接PQCへ移れない場合は、少なくとも384ビットの曲線への移行が推奨されています。Mattsson氏の基準は、P-384を短期解に限定する点で、BSIの勧告よりさらに厳しいものです。

## 議論はどこへ動いたか

整理すると、争点は三層に分かれました。複合方式という仕組み自体は、Lange氏やLedkov氏の支持に見られるように、ヘッジとしての価値が改めて確認されています。方式の数については、Abbott氏の棚卸しにより、「提案者のいない方式を残すのか」という検証可能な問いになりました。そして最も熱いのが、従来成分の格付けです。登録簿のRecommended=Yを根拠に現状を守るのか、新たな暗号解析を理由にP-256の表示をDへ変え、新規仕様の曲線基準を引き直すのか。

これは複合ML-DSAに限った話ではありません。単独で非推奨の曲線はハイブリッドにも使うべきでない、というMattsson氏の基準が通れば、鍵交換のハイブリッド構成や、他のプロトコルの新規仕様にも波及します。逆に、落として後で戻す誤りを避けよというLedkov氏の主張は、移行期の選択肢を広く残す側の論理です。複合署名の文書が、その線引きの最初の戦場になっています。

次に見るべきは、議長がこの議論をどう判定するかです。-00のままIESGへ送るのか、方式を絞った-01を求めるのか、P-256の格付け変更を別途扱うのか。結果が出たら続報します。
