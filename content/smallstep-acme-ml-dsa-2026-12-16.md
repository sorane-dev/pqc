---
type: article
title: "Smallstep、ACMEでML-DSA証明書を発行する早期アクセスを開始：開発・検証環境向け"
description: "デバイスアイデンティティ基盤のSmallstepは2026年12月16日、ACMEプロトコルでML-DSA証明書を発行する早期アクセスを開始しました。証明書鍵はML-DSA-44／65／87、認証局はML-DSA-65／87に対応し、開発・検証環境での互換性評価を想定しています。"
timestamp: '2026-12-16'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [pki, migration, implementation]
sources:
  - resource: "https://www.globenewswire.com/news-release/2026/12/16/3422625/0/en/smallstep-launches-post-quantum-early-access-and-operation-silent-night-to-restore-sanity-to-the-pqc-conversation.html"
    title: "Smallstep発表「Smallstep Launches Post-Quantum Early Access」（2026年12月16日）"
---

デバイスアイデンティティ基盤を提供するSmallstepは2026年12月16日、耐量子署名[ML-DSA](term-ml-dsa.md)の証明書をACMEプロトコルで発行する早期アクセスを開始したと発表しました。証明書鍵はML-DSA-44、ML-DSA-65、ML-DSA-87に対応し、認証局（CA）側はML-DSA-65とML-DSA-87に対応します。標準的なACMEクライアントで取得でき、自組織のサーバーに配置して、ブラウザ、デバイス、ライブラリ、検証側との互換性を評価する使い方を想定しています。

あわせて、step-ca、step CLI、ホスト型CAエンドポイントでのハイブリッド鍵交換X25519MLKEM768対応も案内されています。鍵交換は[ML-KEM](term-ml-kem.md)とのハイブリッドで既に広がりつつある一方、証明書の署名側は公開Web向けの信頼基盤ではまだ移行途上です。今回の提供はSmallstepのCAから発行する証明書であり、公開Webで信頼される証明書ではありません。位置づけは、本番移行そのものではなく、開発・検証環境で互換性の穴を先に見つけるための道具です。

Smallstepのマイク・マローン最高経営責任者は、耐量子対応の準備はQ-Dayの予測ではなく、基盤を作り直さずに暗号を切り替えられる状態を作ることだ、と述べています。12月2日のNSAによる移行加速の呼びかけを受けた発表ですが、実務上の意味は「試せる証明書が標準手順で手に入る」点にあります。
