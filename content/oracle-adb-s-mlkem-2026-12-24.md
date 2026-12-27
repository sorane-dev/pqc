---
type: article
title: "Oracle Autonomous AI Database Serverless、TLS 1.3でハイブリッドML-KEM鍵交換に対応"
description: "サーバー側はTLS 1.3とML-KEMのハイブリッド鍵交換を受け付ける状態にあり、実際に耐量子化されるかはクライアント側のドライバと設定で決まる。ML-DSA証明書は今後の対応とされている。"
timestamp: '2026-12-24'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [tls, key-exchange, cloud, operations]
sources:
  - resource: "https://blogs.oracle.com/autonomous-ai-database/oracle-autonomous-ai-database-serverless-is-ready-for-tls-1-3-and-post-quantum-key-exchange-are-your-clients-ready"
    title: "Oracle Autonomous AI Database Serverless is ready for TLS 1.3 and post-quantum key exchange"
---

## サーバー側は対応済み、残りはクライアント側

Oracleは、Autonomous AI Database Serverless（ADB-S）がTLS 1.3で構成され、ML-KEMと従来のECDHEを組み合わせるハイブリッド鍵交換と、ML-KEM単独の鍵交換の両方をサポートすると説明しました。クライアントが両方に対応する場合はハイブリッドが優先されます。

ただし、実際にどの鍵交換が選ばれるかは接続の両端で決まります。Oracle AI Database 26aiの対応クライアントは既定でハイブリッドが有効ですが、Database 19cのクライアントは19.32以降への更新と、次世代暗号プロバイダへの切り替えが必要です。TLS 1.2の接続は互換性のために残りますが、ML-KEM鍵交換は使われません。

## 確認すべきこと

Oracleは、接続するドライバ、ランタイム、OS、コネクションプールと明示的なTLS設定を棚卸しし、古い接続も含めて試験することを勧めています。既存の接続ウォレットを、TLS 1.3とPQC鍵交換のためだけに差し替える必要はないとされています。

保管データの暗号化は鍵交換とは別で、ADB-Sは既定でAES-256を使います。ML-DSA証明書への対応は、認証局が発行に対応していくのに合わせて今後提供される予定で、時期は示されていません。マネージドサービス側の対応が進んでも、利用者側の接続経路が古いままでは耐量子化したことにはならない、という構図がそのまま表れた発表です。
