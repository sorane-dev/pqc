---
type: article
title: "ソウル大、耐量子の閾値暗号で部分復号を約7,000分の1に：CCA安全性まで証明"
description: "ソウル大学の研究チームは、秘密鍵を複数人で分担する耐量子の閾値公開鍵暗号について、効率性、非対話型復号、選択暗号文攻撃への安全性を同時に証明したと発表しました。16人中8人の協力で復号する設定では、参加者1人当たりの送信量が従来研究の約16.4MBから約2.3KBに減ります。"
timestamp: '2026-12-16'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [research, migration]
sources:
  - resource: "https://techxplore.com/news/2026-12-encryption-method-groups-quantum.html"
    title: "Tech Xplore「New encryption method lets groups share control of data while guarding against quantum attacks」（2026年12月16日）"
  - resource: "https://eprint.iacr.org/2026/1585"
    title: "Cryptology ePrint Archive 2026/1585「Proving Threshold Regev PKE from Adaptive Hint-MLWE」"
---

ソウル大学コンピュータ工学科のソン・ヨンス教授のチームは2026年12月16日、耐量子の閾値公開鍵暗号に関する研究成果を発表しました。閾値暗号は、復号に必要な秘密鍵を1人が持たず、複数参加者で分担し、定められた人数が協力したときだけ復号できる方式です。論文はCryptology ePrint Archiveに公開され（2026/1585）、2026年11月11日の韓国全国暗号コンテストで大賞を受賞しています。

技術的な核は、格子暗号の基礎であるRegev暗号の閾値化です。従来は、各参加者が出す部分復号から秘密鍵の情報が漏れる問題を、大きなノイズを加えることで抑えていたため、暗号文と通信量が膨らんでいました。チームは「Adaptive Hint-MLWE」という新しい問題を定義し、標準的な格子仮定であるMLWEが困難ならこの問題も困難であることを証明することで、大きなノイズなしに安全性を示しました。これにより、効率性、参加者が1回送信するだけの非対話型復号、改変された暗号文を使った選択暗号文攻撃（CCA）への安全性の3条件を同時に満たす、閾値Regev暗号として初めての証明になったとしています。

性能面では、128ビット安全性で暗号文サイズが先行研究（Pilvi、ASIACRYPT 2025）比23〜81%減りました。16人中8人の協力で復号する設定では、参加者1人当たりの部分復号が約2.3KBで、同時期の研究の約16.4MBに対して約7,000分の1です。

NISTは2026年にマルチパーティ閾値方式の募集を行っており、鍵を単一の管理者に預けない設計は、デジタル資産のカストディ、電子投票、企業の重要鍵管理などで需要があります。今回の成果は製品ではなく証明と構成の提示ですが、[ML-KEM](term-ml-kem.md)の基礎にある格子仮定の上で、分散管理まで含めた移行先の選択肢が具体化しつつあることを示しています。
