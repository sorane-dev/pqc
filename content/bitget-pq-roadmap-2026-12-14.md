---
type: article
title: "Bitget、年内にBitcoinコールド保管を未露出アドレスへ移行：TLSは2027年第1四半期、鍵バックアップは同年末まで"
description: "暗号資産取引所Bitgetは12月14日、耐量子ロードマップを公表しました。長期保有するBitcoinを2026年内に公開鍵未露出の単回使用アドレスへ移し、2027年第1四半期にTLSのハイブリッド鍵交換を有効化し、最重要の鍵素材は2027年末までに耐量子方式で保護する計画です。"
timestamp: '2026-12-14'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [bitcoin, digital-assets, tls, migration]
sources:
  - resource: "https://cryptobriefing.com/bitget-unveils-post-quantum-roadmap-completing-bitcoin-cold-storage-migration-by-year-end/"
    title: "Bitgetプレスリリース「Bitget unveils post-quantum roadmap, completing Bitcoin cold storage migration by year-end」（2026年12月14日）"
---

暗号資産取引所Bitgetは12月14日、[暗号アジリティ](term-crypto-agility.md)を軸とする[耐量子](term-pqc.md)ロードマップを公表しました。まず、同社が直接管理するコールドウォレットで長期保有するBitcoinを、公開鍵がオンチェーンに現れたことのない単回使用のP2WPKH・P2WSHアドレスへ移し、2026年内の完了を目指します。公開鍵は資金を使うまでハッシュの背後に隠れるため、Bitcoinの現行ルールのままで、将来の量子攻撃者が秘密鍵の導出を試みる最も直接的な経路を閉じられると説明しています。ただし、トランザクションをブロードキャストしてから承認されるまでの短時間に公開鍵が見える問題は残り、署名方式レベルの変更が必要だと同社も認めています。移行対象のBitcoin数量や移行先アドレスは公表されていません。

オフチェーン側では、マッチングエンジン、内部決済、API層を含む暗号利用の棚卸しと、NISTの耐量子アルゴリズムのベンチマークを2027年第1四半期までに行い、バージョン付き鍵とダウングレード防止を備えたアルゴリズム入替機構を同四半期に試行して第2四半期に主要システムへ広げる計画です。TLS 1.3については、古典方式と[ML-KEM](term-ml-kem.md)を組み合わせる[ハイブリッド鍵交換](term-hybrid-key-exchange.md)を採用し、2027年第1四半期に有効化しやすい接続から切り替えます。認証局のP-256からの移行は2027年3月中旬までに行うとしています。

秘密鍵バックアップ、MPCの鍵シャード、復旧鍵といった最重要の長期鍵素材については、2027年第1四半期に耐量子暗号方式を選定・検証し、同年末までに導入します。CEOのGracy Chen氏は、量子計算は現時点で利用者資産への脅威ではないとしつつ、対応は「パニックでも油断でもなく、早期に日程を決めて行うエンジニアリング」だと述べています。利用者に必要な対応はないと案内されています。
