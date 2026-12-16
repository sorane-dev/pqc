---
type: article
title: "IETF SIDROPS、RPKIの耐量子署名実験をワーキンググループ文書に：本番プロファイルは未決定"
description: "IETF SIDROPSワーキンググループは2026年12月16日、RPKIにおける耐量子署名の実験と移行検討をまとめたdraft-ietf-sidrops-pqc-rpki-00を公開しました。ML-DSA-65や複合署名の検証実験を含む情報提供文書で、本番のアルゴリズム選択を決めるものではありません。"
timestamp: '2026-12-16'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [standards, signatures, pki, implementation]
sources:
  - resource: "https://datatracker.ietf.org/doc/draft-ietf-sidrops-pqc-rpki/"
    title: "draft-ietf-sidrops-pqc-rpki-00（2026年12月16日）"
  - resource: "https://datatracker.ietf.org/group/sidrops/documents/"
    title: "IETF SIDROPS 文書一覧"
---

## ワーキンググループ文書になった実験報告

インターネットの経路情報の正当性を署名で裏付けるRPKIについて、IETF SIDROPSワーキンググループの文書draft-ietf-sidrops-pqc-rpki-00が2026年12月16日に公開されました。著者は京都大学のTomoki Yoshikawa氏とL. Velvindron氏です。個人ドラフトとして議論されてきた実験報告が、ワーキンググループ文書として扱われる段階に入りました。

現行のRPKIアルゴリズムプロファイルはRSAとSHA-256を基礎としており、資源証明書、CRL、マニフェスト、ROAなどの署名が対象です。本書は古典方式、耐量子方式、[複合署名](term-composite-ml-dsa.md)の候補を比較し、RPKI形式の証明書・CRL・マニフェスト・ROAの試験オブジェクトを生成・検証した結果、現行方式と次期方式で別々に検証した出力の比較、RSAの親CAの下に複合署名の子CAを置く「Mixed Tree」の実験、並行公開した場合のリポジトリ規模やRRDP応答サイズの見積もりを報告しています。

## 実験結果と残る課題

実験では、純粋な[ML-DSA](term-ml-dsa.md)-65、複合ML-DSA、Mixed Treeの各リポジトリについて、実験的なrpki-clientとRoutinatorの拡張が検証し、RSAベースラインと同じ検証済みROAペイロード（VRP）を生成しました。実験的なKrill拡張では、RSA親の下に複合署名の子CAを作り、ROAの公開・置換とRSAへのロールバックまで確認しています。

ただし本書自身が限界を明記しています。2つの検証実装は同じOpenSSLと複合署名プロバイダを基盤としており、独立した暗号実装間の相互運用性や本番準備が示されたわけではありません。外部とのプロビジョニング相互運用、公開RPKIを模した多CAコーパスでの再署名、本番ネットワークでの配布測定、HSM対応などは未了です。

位置付けも重要です。本書は情報提供（Informational）文書であり、RFC 7935やRFC 6916を更新せず、新しいRPKIアルゴリズムプロファイルを定義せず、評価した方式の本番利用を認めるものでもありません。本番のアルゴリズム選択は、暗号・実装・運用の情報が十分に揃った時点で別途決める、という整理です。ルーター自体は検証済みペイロードを受け取るため耐量子署名を直接処理する必要はなく、移行の主戦場はCA、リポジトリ配布、検証側にあります。
