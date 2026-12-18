---
type: article
title: "GitHub、AI Scanに弱い暗号と古典暗号のアラート：PQC移行の棚卸しの入口に"
description: "GitHubは2026年12月18日、code scanningのAI Scanが弱い暗号と、PQC移行で見直しが要る古典暗号の使用箇所を指摘する機能をパブリックプレビューで公開しました。完全な暗号棚卸しではなく、優先順位付けの出発点と位置づけられています。"
timestamp: '2026-12-18'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [ai, inventory, operations, implementation]
sources:
  - resource: "https://blog.github.com/changelog/2026-12-18-ai-scan-support-for-cryptographic-strength-and-pqc-migration-alerts-public-previ/"
    title: "GitHub Changelog「AI Scan adds alerts for weak and classical cryptography」（2026年12月18日）"
---

GitHubは2026年12月18日、リポジトリ向けcode scanningのAI Scanに、暗号の使用箇所を指摘するアラートを追加したと発表しました。対象は2種類です。置き換えや設定強化が要る「弱い暗号」と、現時点では弱いとは言えないものの耐量子暗号への移行計画で見直しが要る「古典暗号」です。パブリックプレビューとしてGitHub.comで提供され、AI Scanを使うリポジトリでは既定で有効になります。

同社が挙げる課題は、アルゴリズム名を検索しても、それが接続の保護に使われているのか、署名検証なのか、テスト用なのかが分からないことです。AI Scanのアラートは該当するコードや設定を示し、指摘理由と、調査・変更すべき点を示すとされています。

## 利用条件と限界

AI Scanは公開リポジトリで利用でき、非公開・内部リポジトリではGitHub Code SecurityまたはGitHub Advanced Securityが必要です。GitHub Enterprise Serverでは利用できません。GitHub Copilotのライセンスは不要ですが、スキャンごとにCode Security AI creditsとGitHub Actionsの実行時間を消費します。

GitHub自身、アラートは「完全な[暗号棚卸し](term-cryptographic-inventory.md)やコンプライアンス評価ではなく、出発点」だと明記しています。対象アルゴリズムや検出範囲の詳細も発表では示されていません。

## 含意

Microsoftが同日に重要製品・サービスの移行目標を2027年末へ前倒しし、暗号棚卸し機能の提供を打ち出したのと並んで、開発基盤側でも「古典暗号がどこで、どう使われているか」を自動で洗い出す動きが始まりました。ただし、リポジトリ内の指摘だけでは、実行環境の設定、外部サービス、証明書、鍵管理まで含めた棚卸しにはなりません。検出結果をCBOMや移行計画へどう接続するかが次の論点になります。
