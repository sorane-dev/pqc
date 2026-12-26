---
type: article
title: "CRYPTREC暗号リスト全面改定：PQCリストにML-DSAとSLH-DSAが加わり、Category 3以上の利用を推奨"
description: "デジタル庁・総務省・経済産業省は2026年12月25日付でCRYPTREC暗号リスト（CRYPTREC LS-0001-2026）を全面改定しました。耐量子計算機暗号（PQC）リストの署名にはML-DSAとSLH-DSAが掲載され、鍵共有のML-KEMと合わせてNISTの主要3標準がそろいました。"
timestamp: '2026-12-25'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [standards, japan, procurement, signatures, key-exchange]
sources:
  - resource: "https://www.cryptrec.go.jp/list/cryptrec-ls-0001-2026.pdf"
    title: "デジタル庁・総務省・経済産業省「電子政府における調達のために参照すべき暗号のリスト（CRYPTREC暗号リスト）」（CRYPTREC LS-0001-2026、2026年12月25日）"
  - resource: "https://www.cryptrec.go.jp/en/list.html"
    title: "CRYPTREC「CRYPTREC Ciphers List」"
---

デジタル庁・総務省・経済産業省は2026年12月25日付で、「電子政府における調達のために参照すべき暗号のリスト（[CRYPTREC](term-cryptrec.md)暗号リスト）」（CRYPTREC LS-0001-2026）を公表しました。更新履歴には同日付で「全体［全面改定］」と記されています。

電子政府推奨暗号リストの表2「耐量子計算機暗号（PQC）リスト」は、現行暗号の解読に利用可能な水準の量子コンピュータへの耐性が確認された暗号技術のリストで、Category 3以上の利用を推奨すると明記されています。公開鍵暗号の署名には[ML-DSA](term-ml-dsa.md)（ML-DSA-44、ML-DSA-65、ML-DSA-87）と[SLH-DSA](term-slh-dsa.md)（SLH-DSA-SHA2-192[s/f]、SLH-DSA-SHAKE-192[s/f]、SLH-DSA-SHA2-256[s/f]、SLH-DSA-SHAKE-256[s/f]）が掲載され、鍵共有には[ML-KEM](term-ml-kem.md)-768とML-KEM-1024が掲載されています。ML-DSAとSLH-DSAについては、FIPS 204およびFIPS 205に規定される事前ハッシュ版（HashML-DSAおよびHashSLH-DSA）を含むと注記されています。

## パラメータ選択の注意

ML-DSA-44は掲載されていますが、注記では可能な限りML-DSA-65又はML-DSA-87の利用を推奨し、特に長期的な保護が必要なデータを取り扱う用途ではこれを強く推奨するとされています。ML-DSA-44のセキュリティカテゴリは、鍵生成に用いる乱数生成器のセキュリティ強度が128ビット以上192ビット未満の場合はCategory 1、192ビット以上の場合はCategory 2とされています。SLH-DSAはCategory 3の192とCategory 5の256が掲載され、Category 1相当の128は掲載されていません。ML-KEMもCategory 3の768とCategory 5の1024のみで、512は掲載されていません。

また、表2の公開鍵暗号については、当面の間、「暗号強度要件（アルゴリズム及び鍵長選択）に関する設定基準」を適用しないと注記されています。同基準の見直しを検討する予定とも記されています。

## 含意

政府調達で参照されるリストのPQCリストに、鍵共有だけでなく署名の方式も掲載されたことで、政府機関などがPQC移行を計画する際の方式選択の参照先がそろいました。Category 3以上の利用を推奨するという線引きは、パラメータ選択の実務上の目安になります。一方で、このリストは調達時に参照すべき暗号のリストであり、移行期限や民間事業者への義務を定めるものではありません。同日に指示された政府機関などのPQC移行工程表（2026年度中に策定、優先度の高い情報システムは2031年まで）と合わせて、対象システムの特定と暗号利用状況の把握が進む中で、このリストがどう使われるかが次の確認点です。
