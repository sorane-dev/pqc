---
type: article
title: "libsodium 1.0.23、ML-DSA-44とSLH-DSAを追加：定番ライブラリにPQC署名"
description: "広く組み込まれるC暗号ライブラリlibsodiumの1.0.23（2026年12月21日公開）は、ML-DSA-44とSLH-DSA-SHA2-128sの耐量子署名を追加しました。1.0.22で入ったML-KEM-768に署名側が加わった形で、パラメータは最小セットのみという選択です。"
timestamp: '2026-12-21'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [implementation, signatures, migration]
sources:
  - resource: "https://raw.githubusercontent.com/jedisct1/libsodium/master/ChangeLog"
    title: "libsodium ChangeLog（Version 1.0.23）"
  - resource: "https://github.com/jedisct1/libsodium"
    title: "jedisct1/libsodium（GitHub）"
---

C暗号ライブラリlibsodiumの1.0.23が2026年12月21日に公開され、[ML-DSA](term-ml-dsa.md)-44（`crypto_pqsign_mldsa44_*`）と[SLH-DSA](term-slh-dsa.md)-SHA2-128s（`crypto_pqsign_slhdsa_sha2128s_*`）の耐量子署名が追加されました。1.0.22で入った[ML-KEM](term-ml-kem.md)-768に署名側が加わった形です。あわせてSHA-256がx86とARMのハードウェア命令を使うようになっています。

パラメータ選択は最小セットのみで、ML-DSAは44、SLH-DSAはSHA2-128sだけです。格子ベースとハッシュベースという異なる仮定の署名を1つずつ用意し、選択肢を絞るlibsodiumらしい割り切りです。監査状況やビルド形態ごとの包含範囲は、本記事の執筆時点で未確認です。
