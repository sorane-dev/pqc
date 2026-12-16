---
type: article
title: "量子計算機への備えは暗号の移行だけではない：米国の新しい輸出管理が示す「部材」と「行為」の規制"
description: "米商務省が12月15日に発効させた量子・半導体関連の輸出管理は、冷却装置など量子計算機の部材を対象にし、暗号そのものは規制していない。部材の管理、暗号を破る行為の制限、そして暗号の移行という三つの手の関係を、はじめて読む人向けに整理する。"
timestamp: '2026-12-16'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: 米国の官報、BIS・SIPRI・Anthropic・Microsoft・NSAなどの公開資料をもとに、AIが執筆しました。
tags: [policy, quantum, export-control, us, fundamentals]
sources:
  - resource: "https://www.federalregister.gov/documents/2026/12/15/2026-25447/implementation-of-certain-controls-on-critical-quantum-and-semiconductor-technologies"
    title: "米商務省産業安全保障局（BIS）「Implementation of Certain Controls on Critical Quantum and Semiconductor Technologies」（連邦官報、2026年12月15日）"
  - resource: "https://www.bis.gov/press-release/department-commerce-implements-controls-quantum-computing-other-advanced-technologies-alongside"
    title: "BIS「Department of Commerce Implements Controls on Quantum Computing and Other Advanced Technologies Alongside International Partners」（2024年9月5日）"
  - resource: "https://www.sipri.org/publications/2026/research-reports/export-controls-quantum-computing-technology-comparing-eu-south-korean-and-us-controls"
    title: "SIPRI「Export Controls on Quantum Computing Technology: Comparing EU, South Korean and US Controls」（2026年11月）"
  - resource: "https://www.cistec.or.jp/service/seminar/2024kaisei/2024kaisei_setumei.pdf"
    title: "経済産業省「外為法の安全保障貿易管理に係る省令等改正」（令和6年7月8日公布、9月8日施行。CISTEC掲載の説明資料）"
  - resource: "https://sanctionsnews.bakermckenzie.com/japan-updates-listed-controlled-items-to-include-sensitive-items-such-as-quantum-computers/"
    title: "Baker McKenzie「Japan updates Listed Controlled Items to include sensitive items such as quantum computers」（2024年10月15日）"
  - resource: "https://claude.com/changelog/cyber-safeguards-cryptanalysis"
    title: "Anthropic「Updates to our Usage Policy and cyber safeguards for cryptanalysis」（2026年12月8日）"
  - resource: "https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/"
    title: "Microsoft「AI safety can't wait」（2026年12月8日）"
  - resource: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/"
    title: "NSA「NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems」（2026年12月2日）"
---

量子計算機への備えというと、「暗号をPQCに入れ替える話」だと思う人が多いだろう。しかし、国が打てる手はそれだけではない。2026年12月15日（米国時間）、米商務省の産業安全保障局（BIS）が、量子計算機に欠かせない冷却装置などを対象にした輸出管理の規則を連邦官報に載せ、同日に発効させた。この記事は、その規則を入口に、量子計算機への備えにはほかにどんな手があるのかを、軽く眺めてみるものである。先に言っておくと、この規則は暗号のアルゴリズムを規制するものではない。

## 12月15日に発効した規則

BISの規則は暫定最終規則という形で、発効と同時に意見募集が始まった。意見は2027年2月16日まで受け付ける。対象は四つの分野である。

- **大型のヘリウム冷却装置**：4.5ケルビン（零下約268.65度）で1,500ワット以上の冷却能力を持つ、閉じた循環式のもの。
- **極低温の半導体を設計するソフトウェア**：極低温で動かすCMOS集積回路の開発・製造用の設計支援（ECAD）ソフトである。
- **超安定の共振器の部品**：反射損失がきわめて小さい鏡、線幅の細いレーザー、鏡の土台になる基板などである。
- **半導体の「裏面給電」に関するソフトウェアと技術**：量子ではなく、先端半導体の側の項目である。

どれも、世界のどの国向けでも原則として輸出許可が要る。許可の例外も、米国政府向けなどと、一部の同盟国向けの戦略貿易許可に限られる。品目の細かい条件は、事前閲覧版の段階で書いた[以前の記事](us-bis-quantum-2026-12-12.md)でも触れている。

そして、規則が管理しているのは、あくまで装置とソフトウェアと技術である。官報の文書には「暗号を破れる規模の量子計算機」という言い方が何度か出てくるが、それは対象品目の理由を説明する文脈である。暗号アルゴリズムや暗号製品の規制を新しく加えるものではない。

## なぜ「冷却」が入口になるのか

BISの説明はこうである。暗号を破るには、量子ビットが数百万個、場合によっては数千万個必要になる。そこまでの規模の量子計算機には大きな冷却の需要が生じるとみられ、それを満たせるのは大型のヘリウム冷却装置だけだという。ただし、ヘリウム冷却は超伝導磁石など量子と関係のない産業でも使われる。そのため、規制の線は「1,500ワット・4.5ケルビン」と、量子向きの大きなものに絞って引いた、と書いている。

量子計算機は、いまのところ、頭脳（ソフトウェア）だけでなく、冷凍機、極低温で動く電子部品、精密なレーザーや鏡のような、作るのも買うのも難しい部材の上に成り立っている。SIPRIの報告書も、量子ハードウェアの供給網には少数の国が握る「くびれ」があると指摘している。たとえば、希釈冷凍機に使うヘリウム3の生産は、米国とロシアに集中しているという。部材が限られるからこそ、輸出管理という手が効きやすい、というのがこの規制の考え方である。

もっとも、SIPRIの報告書は、こうした規制にはもろさもあると紹介している。米国企業からは、極低温の冷却に偏った管理は、超伝導方式のように高性能の冷却を要する方式に不釣り合いに響くという声があった。また中国は、希釈冷凍機の国産化などに公的な投資を行い、依存を減らそうとしている。部材の規制は、永続的な壁というより、時間を稼ぐ手と見るのが穏当だろう。

## 輸出管理は今回が初めてではない

量子計算機の輸出管理は、2023年ごろから各国で広がってきた。SIPRIによれば、2023年以降、EU加盟国すべて、韓国、米国を含む少なくとも38か国が、量子計算機と関連する装置・ソフトウェア・技術の輸出管理を導入している。

米国は2024年9月、量子計算機そのものや関連の装置、部品、ソフトウェア、技術を、同盟国との合意に沿って管理する規則を出した。極低温のCMOS集積回路も、このときの管理対象に含まれる。今回の規則は、その後に残っていた「穴」、つまり極低温の回路を設計するソフトなどを埋め、さらに冷却装置などへ広げたものと読める。BIS自身も、極低温の設計ソフトの管理は、重大な抜け穴をふさぐためだと説明している。

日本でも、2024年9月に外為法に基づくリスト規制が改正され、量子計算機と、零下268.65度以下で動くように設計したCMOS集積回路などが輸出許可の対象に加わった。どの国向けでも許可が要る点は、今回の米国の規則と同じ作りである。

## もう一つの手：暗号を破る「行為」を縛る

部材の管理は、ハードウェアが対象である。これに対して、暗号を破るという行為そのものに歯止めをかける考え方もある。いま見えている例は、国の法律ではなく、AI事業者の約束事である。

Anthropicは12月8日、利用ポリシーを改め、広く使われている暗号を破る新しい手法や改良した手法の開発、またその安全性を支える数学の問題を解くためにClaudeを使うことを禁止した。標準的なアルゴリズムやその耐量子の後継方式に対する攻撃の研究などが対象で、同社は、この安全策がOpusの利用セッションの0.006%未満に影響すると見込んでいる。一方、アプリに暗号を組み込む、暗号のコードの不具合を直す、古い暗号スイートや弱い乱数の種を直す、といった作業は、制限するつもりはないとしている。

同じ12月8日、MicrosoftのBrad Smith副会長は、さらに踏み込んだ問いを出した。数学の進歩は歓迎しても、暗号を破るために設計されたAIアプリケーションを民間が配備する力には、はっきりした制限があるべきではないか、というものである（詳しくは[別の記事](microsoft-ai-safety-essay-2026-12-13.md)）。

注意したいのは、これらが今のところ、一企業の利用規約や、一企業からの提案にとどまることである。今回確かめた資料の範囲では、暗号の解読研究そのものを国が法で禁じるような動きは見当たらなかった。部材の輸出管理と違い、「行為」の規制は、どこまでを禁止し、どこからを防御のための研究として認めるかという線引きが難しい。これは、これから議論される話題だろう。

## 部材の規制が届かない脅威もある

ここで一つ、混同しないでおきたい点がある。12月2日のNSAの発表は、AI企業が現在使われている一部の暗号の安全性に影響する発見を政府に開示したと説明し、この脅威は、量子計算機をめぐる従来からの懸念と「並んで」存在する、という書きぶりだった。どの方式にどんな影響があるのかは公表されていない。ただ、公表されている範囲では、AIが数学の面で見つけた弱点という話であり、量子計算機を使ったという説明はない。そうである以上、冷凍機や極低温の回路のような量子計算機の部材とは関係がない。部材の輸出管理は、量子計算機への備えにはなっても、この種の脅威には届かない。

だから、結局のところ中心にある答えは変わらない。部材の管理も、行為への歯止めも、危険が現実になるまでの時間を稼ぐ手である。暗号の側は、[CRQC](term-crqc.md)が現れるかどうかや、どんな攻撃が出てくるかにかかわらず、新しい方式に移れる状態にしておく必要がある。国のレベルでも、[NSAが移行の加速を求めた](nsa-2026-12-02.md)ように、軸は引き続き移行である。

量子計算機への備えは、暗号の入れ替え、部材の管理、行為への歯止めの三つが重なり合っている。今回のBISの規則は、そのうちの部材の管理の側が、冷却装置という具体的な形で動いた例として見ておくとよい。
