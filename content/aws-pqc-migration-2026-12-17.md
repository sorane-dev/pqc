---
type: article
title: "AWS、サービスの90%が公開エンドポイントで耐量子鍵交換に対応：全公開TLSは2027年3月、ACM証明書は同年末目標"
description: "AWSは2026年12月17日、サービスの90%が公開エンドポイントで耐量子鍵交換を提供していると公表しました。全公開サービスTLSエンドポイントと全プロトコルでの移行完了見込みは2027年3月、ACMでの耐量子証明書発行目標は2027年12月31日です。90%の分母と算定方法は公表されていません。"
timestamp: '2026-12-17'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [cloud, key-exchange, tls, migration, operations]
sources:
  - resource: "https://aws.amazon.com/blogs/security/accelerating-pqc-migration-on-aws/"
    title: "AWS Security Blog「Accelerating PQC migration on AWS」（2026年12月17日）"
  - resource: "https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/"
    title: "AWS公式「AWS post-quantum readiness」サービス別対応一覧"
---

AWSは2026年12月17日、PQC移行の進捗を公表しました。暗号担当ディレクターのKen Beer氏らによるAWS Security Blogの記事です。12月初旬にAmazonが他の大手テクノロジー企業とともに米政府のPQC導入加速ガイダンスを支持したことを踏まえた投稿と位置づけられています。

中心の数値は、AWSサービスの90%が公開エンドポイントで耐量子鍵交換を提供しているというものです。公開エンドポイント全体の90%でも、通信量や接続数の90%でもありません。分母となるサービス総数、対象一覧、算定方法はブログ本文に示されていません。サービス別対応一覧を見ると、コントロールプレーンのみ対応のもの、顧客がTLSポリシーを選ぶopt-in型のもの、クライアント更新が必要なものが混在しており、それらを90%にどう数えたかは未確認です。

## 完了目標と証明書

AWSは、2027年3月までに全公開サービスTLSエンドポイントおよび全プロトコルで耐量子鍵交換への移行を完了する見込みだとしています。TLSだけでなくIPsecやSSHなども含む範囲です。ただし表現は「見込み」であり、契約上の保証ではありません。

認証側では、2027年初頭にMerkle Tree Certificates（MTC）のテスト基盤を提供し、ACM（AWS Certificate Manager）で耐量子証明書を発行する目標を2027年12月31日へ前倒ししたとしています。ブラウザ側のタイムラインに合わせたものと説明されています。鍵交換が先行し、証明書と認証が後になるという順序は、他の大手クラウドやブラウザの計画とも共通します。

残り10%のサービス名は明示されていません。移行の難所は、対応済みの多数ではなく、ポリシー選択やクライアント更新を要する部分と、対応計画のない旧来サービスに残ると考えられます。90%という数値は、顧客側の接続先が耐量子化されているかを測る指標ではなく、提供側の対応範囲を示す自己申告として読む必要があります。
