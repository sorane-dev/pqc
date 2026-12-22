---
type: article
title: "Cloudflare One Clientベータ、MASQUEで混合鍵交換、ML-DSAサーバ証明書にも対応"
description: "Cloudflare One ClientのWindows向けベータ（2026年12月21日）は、MASQUE接続の鍵交換を標準化された混合X25519MLKEM768へ更新し、耐量子ML-DSAサーバ証明書に対応しました。APIとDNS-over-HTTPSはP-384のままで、証明書対応はアカウントへ段階展開されます。"
timestamp: '2026-12-21'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [cloudflare, key-exchange, signatures, implementation]
sources:
  - resource: "https://developers.cloudflare.com/changelog/post/2026-12-21-warp-windows-beta/"
    title: "Cloudflare Changelog「Cloudflare One Client for Windows (version 2026.10.2792.1)」（2026年12月21日）"
---

Cloudflare One ClientのWindows向けベータ版（2026.10.2792.1、2026年12月21日公開）は、MASQUE接続の鍵交換を標準化された混合X25519MLKEM768へ更新し、耐量子[ML-DSA](term-ml-dsa.md)サーバ証明書に対応しました。証明書対応はアカウントへ段階的に有効化されます。一時的なネットワークエラーで耐量子暗号から不必要にフォールバックしなくなった点も明記されています。

留保として、これはベータ版であり、APIとDNS-over-HTTPSの鍵交換はP-384のままです。ML-DSA証明書のパラメータや有効化範囲、安定版の時期は公式変更履歴では示されていません。鍵交換だけでなく証明書署名側まで踏み込んだクライアント実装として記録する価値がありますが、本番投入と同列には扱えません。
