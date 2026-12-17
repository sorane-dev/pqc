---
type: article
title: "楕円曲線の離散対数に「準指数時間」アルゴリズムの主張：現時点で分かっていること"
description: "12月15日、清華大学の研究者がOpenAIのCodexとの共同作業で、楕円曲線の離散対数問題を準指数時間で解く古典アルゴリズムを提案した。翌日には改良も出ている。主張の中身、検証の状況、専門家の見方、そして実用上の意味を、はじめて読む人向けに整理する。"
timestamp: '2026-12-17'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: Kaiyi Zhang氏のプレプリントとエッセイ、Eike Kiltz氏のプレプリント、Scott Aaronson氏のブログ、Tim Ruffing氏のX投稿、Decryptの記事などをもとに、AIが執筆しました。
tags: [technical-guides, fundamentals, ai, migration]
sources:
  - resource: "https://raw.githubusercontent.com/kzoacn/math/main/preprints/A-deterministic-subexponential-algorithm-for-elliptic-curve-discrete-logarithms-December-15-2026/README.md"
    title: "Kaiyi Zhang「A deterministic subexponential algorithm for elliptic curve discrete logarithms」（2026年12月15日）"
  - resource: "https://raw.githubusercontent.com/kzoacn/math/main/preprints/Elliptic-Curve-Discrete-Logarithms-in-L-half-Time-December-16-2026/README.md"
    title: "Kaiyi Zhang「Elliptic Curve Discrete Logarithms in L[1/2] Time」（2026年12月16日）"
  - resource: "https://hexagonmath.org/2612.02490v1"
    title: "Hexagon「Elliptic Curve Discrete Logarithms in L[1/2] Time」（Kaiyi Zhang、2026年12月15日）"
  - resource: "https://www.kaiyizhang.com/articles/discrete-logarithms.html"
    title: "Kaiyi Zhang「Some Progress on the Discrete Logarithm Problem」"
  - resource: "https://hexagonmath.org/2612.03048v1"
    title: "Hexagon「Elliptic Curve Discrete Logarithms in L[1/2, 2] Time」（Eike Kiltz、2026年12月16日）"
  - resource: "https://scottaaronson.blog/"
    title: "Scott Aaronson「Kaiyi Zhang's (and GPT's) advance on elliptic curve discrete log」（2026年12月16日）"
  - resource: "https://x.com/real_or_random/status/2133141270600319332"
    title: "X投稿 @real_or_random（Tim Ruffing、12月16日）"
  - resource: "https://x.com/real_or_random/status/2133116620079788205"
    title: "X投稿 @real_or_random（Tim Ruffing、12月16日）"
  - resource: "https://x.com/crypto_theory/status/2133297832375541942"
    title: "X投稿 @crypto_theory（Eike Kiltz、12月16日）"
  - resource: "https://eprint.iacr.org/2026/3187"
    title: "Akshima、R. Bacho、Y.-H. Huang、E. Kiltzほか「A Subexponential Time Algorithm for Elliptic Curve Discrete Logarithm」（Cryptology ePrint Archive 2026/3187）"
  - resource: "https://evtrapper.com/secp256k1notes/secp256k1vsZhang.pdf"
    title: "EVTRAPPER「Auditing Zhang's Elliptic Curve Discrete Logarithms in L[1/2] Time」（技術ノート、2026年12月16日）"
  - resource: "https://decrypt.co/385258/chinese-researcher-uses-openai-attack-bitcoin-cryptography"
    title: "Decrypt「Chinese Researcher Uses OpenAI to Attack Bitcoin's Cryptography—Should Holders Be Worried?」"
---

## まず、何が起きているのか

2026年12月15日、清華大学のポスドク研究者Kaiyi Zhang（張）氏が、楕円曲線の離散対数問題を「準指数時間」で解く古典アルゴリズムを提案するプレプリントを公開した。翌日16日には、ルール大学ボーフムのEike Kiltz氏が、その計算量の評価をさらに改良した版を出している。

楕円曲線の離散対数問題とは、公開鍵から秘密鍵を逆算するときに解くことになる数学の問題で、P-256や、Bitcoinで使われるsecp256k1といった曲線の安全性を支えている。二つのプレプリントはどちらも、OpenAIのCodex（GPT-6.3 Astra）との共同作業で作られたもので、原稿は主にAIが書いたと明記されている。12月2日の[米政府の警告](nsa-2026-12-02.md)以降、AIと楕円曲線暗号をめぐる話題が続いていたが、今回はアルゴリズムの内容が公開されている点が異なる。

この記事では、何が主張されているのか、専門家はどう見ているのか、そして移行の計画にどう関わるのかを、数式には深入りせずに整理する。

## 「準指数時間」とは何か

アルゴリズムの速さは、問題の大きさに対して計算量がどう増えるかで比べる。楕円曲線の場合、これまで一般に知られていた最良の古典的な方法はPollardのrho法で、256ビットの曲線なら約2の128乗回の計算が必要とされる。鍵を長くすると、この計算量は急に増えていく。

これに対して「準指数時間」は、多項式時間と指数時間のあいだにある増え方で、記号では L[1/2] のように書かれる。ざっくり言えば、問題が大きくなっても、指数時間ほど急には計算量が伸びない。そのため、もし主張が正しければ、鍵を長くしたときに得られる安全性の伸びは、これまで想定していたより小さくなる可能性がある。

ただし、これは「問題が十分大きいとき」の話である。実際の256ビットや384ビットで、既存の方法より速いとは限らない。

## きっかけは「滑らかさに頼らない」という注文

Zhang氏はエッセイで、経緯を振り返っている。整数の素因数分解や有限体の離散対数でよく使われる方法は、「滑らかな数」、つまり小さな素因数だけでできた数を探すことに頼っている。Zhang氏は、この方向は行き止まりだと考え、GPTに「滑らかさをまったく使わない、L[1/2]時間の離散対数アルゴリズムを見つけてほしい」と頼んだという。その結果、従来とは異なる方法が見つかった、と書いている。

本人によれば、GPT-6.3 Astraが出たのは12月11日で、15日の朝にアカウントが停止されるまでのあいだに、離散対数に関する結果をいくつか得た。アカウント停止のあとは別のアカウントに切り替え、公開してよいという判断を得てから、楕円曲線の結果を公開したという。

## Zhang氏の主張

Zhang氏のプレプリントは、どんな楕円曲線でも、決定的な古典アルゴリズムで離散対数を L[1/2, √12] の時間で解ける、と主張している。√12は約3.46で、この数字が小さいほど速い。

原稿は主にAIが生成したもので、この版の時点で「人間が確認し、理解した部分は一つもない」と書かれている。Lean（証明を機械的に確かめるツール）による検証はあるが、Zhang氏の別の論文が対象にしているのは、定数を特定しない「ある定数cについて L[1/2, c]」という存在の主張で、√12という具体的な定数の証明全体は、端から端まで機械検証されたわけではない。

実用面について、Zhang氏は自身のエッセイで、256ビットの楕円曲線では L[1/2] に数字を入れると、ごく粗い見積もりで約2の151乗回の計算になり、Pollardのrho法の約2の128乗より遅い、と書いている。本人のX投稿でも「パニックになる必要はない。どのアルゴリズムも、いまの暗号に実用的な脅威ではない」と述べている。

## 翌日の改良と、ほかの提案

16日には、Kiltz氏が、定数を√12から2に下げた L[1/2, 2] のアルゴリズムをHexagonに投稿した。こちらもGPT Astra 6.3との共同作業で、Kiltz氏はXで「隠れた定数が巨大なので、実用上の影響はない」と書いている。Hexagonの記載では、この原稿も主にAIが生成したもので、人間が確認し理解したものではないとされている。

Bitcoinの曲線secp256k1については、定数を√6に下げるという短いノートも、別の研究者から出ている。Paul Miller氏は17日（日本時間の朝）に、secp256k1向けの計算量とメモリの見積もりを大きく下げたとXに投稿したが、「Bitcoinは安全なまま」と添えている。

なお、楕円曲線の離散対数を準指数時間で解くという主張は、今回が初めてではない。Kiltz氏らによるePrint 2026/3187も、準指数時間のアルゴリズムを提案していた。こちらは、既存の曲線の大きさよりはるかに大きいところでなければ、Pollardのrho法を上回らないと見積もっている。

## 専門家の見方

Bitcoin向けの暗号ライブラリを手がけるTim Ruffing氏は、このアルゴリズムがPollardのrho法より速くなるのは、曲線が2万ビットを超えてからで、おそらく10万ビットよりずっと上だ、とXで述べた。さらに、2の151乗という数字は主項だけで、証明の中の上界を256ビットで具体的に評価すると、計算時間は2の2000乗を超え、メモリも2の1400乗を超える、とも書いている。ただし、これはLLMに読ませた結果なので、割り引いて見てほしい、と本人が断っている。

計算機科学者のScott Aaronson氏は16日のブログで、これまで楕円曲線暗号の売りは、rho法しか知られた攻撃がないために小さな鍵で済むことだった、と指摘した。そのうえで、256ビットでは新しい方法がrho法に勝てないことを認めたうえで、今後の改良によって状況が変わる可能性に触れ、Bitcoinの移行先として、格子に基づく署名か、少なくとも384ビットの楕円曲線を挙げている。これはAaronson氏自身の見方である。

これに対して、暗号学者のAlfred Menezes氏は「慌てる必要はない」と述べている。Decryptの報道によると、Menezes氏は、広く使われている別の暗号方式であるRSAも、同程度の理論的な進歩を何十年も乗り越えてきたことを挙げた。そのうえで、数学的な主張が正しければ、このアルゴリズムは大幅に最適化できる可能性がある、とも述べている。

また、誤りを指摘する資料も出ている。「EVTRAPPER」名義の12月16日付の技術ノートは、Zhang氏の証明に、和の項を落としている箇所や複素共役の抜けなどがあるとして、主張は成り立たないと述べている。ただし、このノートの指摘が正しいかどうかは、まだ確かめられていない。

## まだ確かめられていないこと

いまの時点で言えるのは、次のことまでである。

- **正しさは未確定。** 論文の中心となる結果は、人間による独立した検証を受けていない。Leanでの検証も、一部の主張や手順にとどまる。
- **実用的な鍵は破られていない。** P-256、secp256k1、P-384のいずれについても、既存の方法より速く解けるという主張は出ていない。壊された鍵も示されていない。
- **12月2日の件との関係は不明。** Zhang氏の結果が、AnthropicやOpenAIが伏せている発見と同じものだという根拠は示されていない。

## 移行への意味

現時点では、今回の結果が、いま使われている鍵をすぐに危うくするものではない、という点で、Zhang氏、Kiltz氏、Ruffing氏らの見方はおおむね一致している。

一方で、もし準指数時間という増え方が正しく、今後の改良で実際の鍵長にも効くようになれば、楕円曲線の鍵を長くしても、安全性はこれまで考えていたほど伸びない可能性がある。その場合、「P-256からP-384へ」という、より長い曲線への切り替えは、つなぎとしては意味があっても、それだけで十分とは限らない。Zhang氏自身も、当面はRSA-3072やP-384を勧めつつ、長い目では、まったく別の難しさに基づく耐量子暗号への移行を勧めている。

読者にとっての結論をまとめる。今回の主張は未検証で、現時点で実用上の影響は示されていない。一方で、主張が正しいかどうかの検証と、その後の改良の行方は、引き続き見ておく価値がある。当面の対応としては、これまでと同様に、ML-KEMやML-DSAのような耐量子の方式への移行を見据えて、自分の組織でどこにどの暗号を使っているかを洗い出しておくことが、引き続き最初の一歩になる。

関連記事：[P-256はどれくらい弱くなったのか](p256-how-weak-2026-12-16.md)、[NSAが米国家安全保障システムのPQC移行加速を要請](nsa-2026-12-02.md)、[P-256 CAの信頼停止で変わるもの、変わらないもの](p256-ca-distrust-primer-2026-12-15.md)、[暗号研究者200名超の公開書簡](cryptographers-letter-2026-12-11.md)
