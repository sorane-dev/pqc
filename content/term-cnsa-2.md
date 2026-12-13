---
type: glossary-term
title: CNSA 2.0
description: 米国NSAが国家安全保障システム向けに定めた耐量子暗号の算法スイート。ML-KEM-1024とML-DSA-87など最強パラメーターを指定する。
profile: sorane-okf/0.3
term_id: cnsa-2
tags: [us, policy, standards]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/0/CSI_CNSA_2.0__FAQ_v2.2.PDF
    title: NSA CNSA 2.0 FAQ
---

CNSA 2.0はCommercial National Security Algorithm Suite 2.0の略で、米国の国家安全保障システム（NSS）で使う暗号方式の一覧です。鍵確立には[ML-KEM](term-ml-kem.md)-1024、署名には[ML-DSA](term-ml-dsa.md)-87、共通鍵暗号にはAES-256、ハッシュにはSHA-384またはSHA-512を指定し、分類レベルによらず最強のパラメーターセットを求めます。

一般の民間システムへの直接の義務ではありませんが、NSS向け製品を作るベンダーや、米政府調達に関わる事業者にとっては実装目標になります。
