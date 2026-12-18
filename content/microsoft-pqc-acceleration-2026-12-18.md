---
type: article
title: "Microsoft、重要製品・サービスの耐量子移行を2029年から2027年末へ前倒し"
description: "Microsoftは2026年12月18日、重要製品・サービスのハイブリッド暗号への移行目標を2029年から2027年末へ前倒しすると発表しました。フロンティアAIによる暗号解析の進展が理由で、PQCA加入と暗号棚卸し機能の提供も示しました。"
timestamp: '2026-12-18'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [migration, operations, cloud, ai, inventory]
sources:
  - resource: "https://www.microsoft.com/en-us/security/blog/2026/12/18/accelerating-the-transition-to-stronger-cryptography/"
    title: "Microsoft Security Blog「Accelerating the transition to stronger cryptography」（2026年12月18日）"
---

Microsoftは2026年12月18日、重要製品・サービスをハイブリッド暗号へ移行する目標を、2026年6月に示した2029年から2027年末へ前倒しすると発表しました。古典暗号と耐量子暗号を併用する形で進め、詳細な計画とロードマップは2027年1月下旬に更新するとしています。

理由として挙げられたのは、フロンティアAIラボの発見により、AIが古典暗号の数学的基盤への新しい攻撃を見つけ得るリスクが高まったことです。ただし同社は、現在の暗号が破られたことが確認されたとは述べていません。量子計算への備えに加え、AIによる暗号解析の加速が移行を急がせる要因になった、という位置づけです。

## 業界連携と顧客向け機能

同社は同日、Linux FoundationのPost-Quantum Cryptography Alliance（PQCA）に加入したと発表しました。PQCAでは、アプリケーションを書き換えずに設定更新で暗号アルゴリズムを交換できるようにする[暗号アジリティ](term-crypto-agility.md)の業界標準づくりを進める計画です。アルゴリズム交換のたびに特定・書き換え・再テスト・再配備を繰り返す現状のコストが、背景として挙げられています。

顧客向けには、2027年初頭にMicrosoft Security Exposure ManagementとMicrosoft Perceptionへ、暗号資産の棚卸しとPQC readinessの機能を導入するとしています。証明書、アルゴリズム、ライブラリ、依存関係を[暗号棚卸し](term-cryptographic-inventory.md)として一元化し、脆弱な暗号の使用箇所と優先順位を示す狙いです。

## 含意

大手プラットフォーム事業者が自社製品の移行期限を2年前倒ししたことは、依存する組織の計画にも影響します。ただし対象は「重要製品・サービス」であり、全製品の完了を意味しません。2027年1月下旬のロードマップで、対象範囲と製品ごとの時期を確認する必要があります。
