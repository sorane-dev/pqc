---
type: article
title: "PKI Consortium PQC Conference 2026（アムステルダム）概要：日立の複合署名実装からNSA勧告への緊急パネルまで"
description: "12月1〜3日にアムステルダムで開かれたPKI ConsortiumのPQC会議は97セッション規模。資料と動画が公開されており、日立のハードウェア分離型複合署名の実装報告など、日本の読み手にも有用な講演が多い。"
timestamp: '2026-12-13'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: ["イベント", pki]
sources:
  - resource: "https://pkic.org/events/2026/pqc-conference-amsterdam-nl/agenda/2026-12-01/"
    title: "PKI Consortium PQC Conference 2026 アジェンダ"
  - resource: "https://pkic.org/events/pqc-conference-amsterdam-nl/sessions/practical-implementation-of-hardware-separated-composite-signatures-for-larg/"
    title: "日立・ハードウェア分離型複合署名のセッション"
  - resource: "https://www.cryptrec.go.jp/exreport/cryptrec-ex-3503-2025.pdf"
    title: "CRYPTREC 2025年度 耐量子計算機暗号への移行に関する技術動向調査（日立）"
---

## 会議の規模と性格

PKI Consortium主催のPost-Quantum Cryptography Conference 2026は、12月1〜3日にアムステルダムでハイブリッド開催されました。セッションアーカイブには97件が登録され、講演資料と録画が公開されています。ベンダー中立のコミュニティ会議で、商業メッセージは初日のスポンサー1分ピッチのみ、という運営方針も明示されています。

プログラムは移行の実務に寄っています。初日はオランダの国家としての移行、量子計算機の現在地、[CBOM](term-cbom.md)構築後の優先順位付け、金融セクターの協調などが並び、2日目はサプライチェーンのPQC対応状況、[ML-DSA](term-ml-dsa.md)のダウングレードと相互運用性の失敗、PKI成熟度モデルのPQC拡張、Siemens Trust Centreでの実装事例などが扱われました。

会期中には米NSAの加速勧告が発表され、最終日朝には急遽「NSA and UK NCSC: move to post-quantum cryptography NOW」と題したパネルが追加されました。勧告が何を言い、何を言っていないか、組織が今すぐ変えるべきことは何かを、IBMやHSBCの講演者が議論する構成です。同じ最終日には[Merkle Tree Certificates](term-mtc.md)のブラウザ適用、欧州PQCロードマップの振り返りも置かれています。

## 日立の発表：カードを替えずに複合署名を始める

日本の読み手に特に関係が深いのは、12月3日の日立製作所・鈴木茜氏とHitachi America・内山博樹氏の講演です。数千万枚規模の証明書を運用する大規模[PKI](term-root-ca.md)では、配布済みのスマートカードを一斉に交換するコストと時間が移行の障壁になります。

提案は、既存カードが持つRSA等の従来署名鍵と、サーバー側[HSM](term-hsm.md)が持つML-DSA等のPQC署名能力を組み合わせ、IETF LAMPSの[複合署名](term-composite-ml-dsa.md)（Composite ML-DSA）として一つの署名に合成する「ハードウェア分離」方式です。利用者側のハードウェアを即時に替えなくてもPQC導入を始められます。

講演では実装・評価で見つかった3つのリスクが具体的に挙げられています。プロトコルをまたいだ署名合成、複合署名用鍵が単一アルゴリズム署名に意図せず流用される問題、分離された信頼ドメイン間でのデバイスなりすましです。これらに対してデバイスバインディングのアーキテクチャを提示し、クラウドHSMと市販のPKIスマートカードによる試作の検証結果と、数千万証明書規模の移行モデルでの運用影響評価を共有しています。

この内容の一部は、CRYPTRECの2025年度「耐量子計算機暗号への移行に関する技術動向調査」（日立製作所受託、鈴木氏が執筆者）にもつながっています。日本語の報告書と英語の講演資料・動画を往復できる点でも、移行設計の参考資料として価値があります。

## 資料の使い方

セッションアーカイブから各講演の資料と録画にアクセスできます。移行の優先順位付け、金融・交通などのセクター別ラウンドテーブル、ダウングレード攻撃への警告、PQC予算の立て方など、自組織の論点に近いものから拾い読みするのが効率的です。次回2027年はトロント開催（11月16〜18日）が予定されています。
