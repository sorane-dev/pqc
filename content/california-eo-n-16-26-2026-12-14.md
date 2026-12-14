---
type: article
title: "カリフォルニア州、行政命令で州機関に弱い暗号の廃止を指示へ：72時間以内に州技術局が通達"
description: "ニューサム知事が12月11日に出した行政命令N-16-26は、州技術局に対し、72時間以内に州の機関へ「既知および疑いのある弱い」暗号の廃止と、AIや量子コンピュータによる攻撃に強い方式への置き換えを指示するよう求めた。法案ではなく知事の行政命令である。"
timestamp: '2026-12-14'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [policy, ai, us, migration]
sources:
  - resource: https://www.gov.ca.gov/wp-content/uploads/2026/12/N-16-26-AI-Implementation.FINAL-SIGNED.pdf
    title: カリフォルニア州行政命令N-16-26（署名済み原文）
  - resource: https://www.gov.ca.gov/2026/12/11/governor-newsom-issues-executive-order-advancing-an-emergency-shutoff-caps-on-rsi-and-stronger-encryption-to-inform-pending-legislation/
    title: カリフォルニア州知事室の発表（2026年12月11日）
  - resource: https://techmeasured.com/business/newsom-ai-order-n-16-26-shutdown-guidance-rsi-metrics-72-hour-encryption
    title: "TechMeasured「Newsom's AI order N-16-26: shutdown guidance, self-improvement metrics and a 72-hour encryption deadline」"
  - resource: https://ppc.land/newsom-gives-californias-tech-agency-72-hours-to-order-weak-encryption-out/
    title: "PPC Land「Newsom gives California's tech agency 72 hours to order weak encryption out」"
---

## 行政命令の内容

米国カリフォルニア州のギャビン・ニューサム知事は、2026年12月11日付で行政命令（Executive Order）N-16-26を出しました。この命令は、州議会で審議されているAIの安全性に関する法案が成立した場合に備えて、州の機関に準備を進めるよう求めるものです。あわせて、州のシステムで使われている弱い暗号をやめるよう指示することも盛り込まれています。SNSでは「州法案」と紹介されることもありますが、議会で審議される法案ではなく、知事が出す行政命令です。

命令は、背景の一つとして「フロンティアAIモデルによる暗号アルゴリズムへの最近の重大な脅威」を挙げています。それが金融市場の大きな変動を招き、できるだけ早く耐量子暗号（PQC）の標準へ移行するよう求める声が広く上がった、と述べています。

## 暗号について命じていること

暗号に関する指示は第3節にあります。

第3a項では、カリフォルニア州緊急サービス局（Cal OES）が、同局のカリフォルニア・サイバーセキュリティ統合センターとともに、新たな脆弱性を踏まえて重要インフラのリスク評価を更新します。あわせて、重要インフラの運用者と連携し、そのシステムで「更新された暗号標準」を速やかに採用するよう求めています。連携（coordinate）という表現で、運用者への命令ではありません。期限も示されていません。

第3b項では、カリフォルニア州技術局（Department of Technology）が、この命令から72時間以内に、州の機関に対して指示を出すよう求められています。指示の内容は、州の最高情報セキュリティ責任者（State Chief Information Security Officer）が判断する「既知および疑いのある弱い」暗号プロトコルとアルゴリズムを廃止し、AIや量子コンピュータを使った攻撃に強い、安全な暗号方式に置き換えることです。

ここで注意したい点が二つあります。一つは、72時間以内に行うのは州技術局が州の機関へ指示を出すことであり、置き換えそのものを終える期限は書かれていないことです。もう一つは、どのアルゴリズムやプロトコルが弱いのかを命令は名指ししておらず、NISTのPQC標準への言及もないことです。判断は州の最高情報セキュリティ責任者に委ねられています。

知事室の同日の発表も、州の機関と部局は古い暗号プロトコルとアルゴリズムを廃止し、AIや量子コンピュータによる攻撃に強い安全な暗号方式に置き換えなければならない、と説明しています。

## これまでの動きとの関係

連邦では12月2日、NSAが国家安全保障システムについてPQC移行の加速を求め、ONCD・NSA・CISAが共同で暗号基盤の更新を急ぐよう呼びかけました（[NSAの移行加速要請](nsa-2026-12-02.md)）。12月11日には、連邦の文民機関に公開IT・OTの棚卸しを指示する[大統領覚書NSPM-19](us-nspm-19-2026-12-11.md)が出ています。州の規制当局による例としては、[ニューヨーク州公益事業委員会](ny-psc-utilities-2026-12-12.md)が電力・ガス・蒸気事業者にPQCへの移行計画を求め、最重要システムについて2027年3月15日までの採用を目標としました。

カリフォルニア州の命令は、まず州政府自身のシステムを対象に、弱い暗号の廃止を指示するよう短期間で求めた点が特徴です。命令が示す期限は、署名日の12月11日から72時間後の12月14日にあたります。州技術局が出す指示の内容、すなわち弱いと判断される暗号の一覧と置き換えの期限が今後の注目点になります。
