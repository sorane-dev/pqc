---
type: article
title: "Mozilla、FirefoxでのP-256 CA信頼停止を2027年3月15日に予定"
description: "公開TLSチェーンのP-256中間・ルートCAを3月15日に拒否する方針を示し、対象CAに隔週報告とMTC対応の準備を求めた。"
timestamp: '2026-12-10'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [pki, tls, operations]
sources:
  - resource: "https://groups.google.com/a/mozilla.org/g/dev-security-policy/c/Hz2eddjL68c"
    title: "Mozilla dev-security-policyの12月10日投稿"
---

## 公開TLSチェーンでP-256 CAを3月15日に信頼停止

Mozillaは12月3日の移行加速方針に続き、12月10日にdev-security-policyメーリングリストで、FirefoxにおけるECDSA P-256 CA証明書の信頼停止予定を公表しました。2027年3月15日以降、FirefoxはP-256の署名を含む公開信頼の証明書チェーン（P-256鍵を使う中間CAおよびルートCA）を受け入れなくなります。サーバー証明書（リーフ証明書）自身がP-256鍵を使う場合は今回の対象外としています。

Mozillaは12月2日に該当CAへ連絡し、代替チェーンへの発行切り替えを要請しました。P-256チェーンから発行される証明書の多くが有効期間90日以下であることから、12月15日までに発行を切り替えれば3月15日が現実的な最短の信頼停止日になると説明し、Chrome・Apple・Microsoftの予定とも時期をそろえています。

## 対象CAへの隔週報告義務と運用上の要請

2027年1月1日から、影響を受けるCAはBugzilla上で隔週の進捗報告を公開することが求められます。報告には、3月15日時点で有効なまま残るP-256チェーン上の証明書数、未置換の件数、置換に向けた対応内容を含める必要があります。

またCAに対しては、加入者へACMEやARIなどの自動更新手法と短期間証明書の利用を促すこと、P-384やRSA-3072などより強度の高いアルゴリズムを案内すること、大量失効や緊急発行停止を想定した手順を見直し訓練することを求めました。

## 2027年第1四半期のMerkle Tree Certificates対応

耐量子認証に向けて、Mozillaは2027年第1四半期にFirefoxでMerkle Tree Certificates（MTC）へ対応する目標を示しました。近くCAオンボーディング計画とPost-Quantum Root Storeポリシーの草案について意見募集を行い、他のルートプログラムやCA/Browser Forumと共通要件の策定を進めるとしています。
