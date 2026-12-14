---
type: article
title: "Let's Encrypt、APIのステージングで耐量子ハイブリッド鍵交換を有効化：本番は2027年1月初旬予定"
description: "Let's Encryptは12月14日、ステージングAPIで耐量子鍵交換アルゴリズムmlkem768x25519を有効化したと発表しました。対応クライアントの安全性を高める変更で、本番APIへの適用は2027年1月初旬を計画しています。"
timestamp: '2026-12-14'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [tls, key-exchange, pki, operations]
sources:
  - resource: "https://community.letsencrypt.org/t/post-quantum-hybrid-tls-for-let-s-encrypt-api/254706"
    title: "Let's Encrypt公式フォーラム「Post-Quantum Hybrid TLS for Let's Encrypt API」（2026年12月14日）"
---

Let's Encryptは12月14日、ステージングAPIで[耐量子](term-pqc.md)鍵交換アルゴリズム `mlkem768x25519` を有効化したと発表しました。これは[ML-KEM](term-ml-kem.md)-768と[X25519](term-x25519.md)を組み合わせる[ハイブリッド鍵交換](term-hybrid-key-exchange.md)で、対応するクライアントとのTLS接続を、将来の量子計算機による事後解読から守るための変更です。

同団体は、今回の変更で障害は生じない見込みだとし、問題や懸念があれば公式フォーラムへ報告するよう呼びかけています。本番APIへの適用は2027年1月初旬を計画しています。

証明書そのものの耐量子化とは別の、API接続の鍵交換側の先行対応です。ACMEクライアントや自動化基盤がLet's Encrypt APIへ接続する経路でも、対応クライアントから順に[収穫して後で解読する](term-hndl.md)攻撃への耐性が付くことになります。
