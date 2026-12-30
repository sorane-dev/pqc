---
type: article
title: "Android、2027年1月にTLS鍵交換をX25519MLKEM768優先へ　認証側はML-DSAとMTCが後段"
description: "Googleは12月29日、Androidのネットワークスタックの耐量子移行計画を公表した。対応するAndroid 12以降では2027年1月にConscryptのTLS 1.3鍵交換優先順位がX25519MLKEM768先頭に変わる。認証側は2027年初頭のプライベートML-DSAトラストアンカーと同年後半のMerkle Tree Certificatesベースのトラストストアが後段で、その間はP-256公開CAのルート／中間証明書の信頼停止で古典側を畳む。"
timestamp: '2026-12-29'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [tls, key-exchange, pki, implementation, operations, migration]
sources:
  - resource: "https://developer.android.com/blog/posts/securing-androids-network-connections-for-the-quantum-era"
    title: "Securing Android's network connections for the quantum era（Android Developers Blog、Google公式）"
---

## 鍵交換は2027年1月、Conscryptの既定順序が変わる

Googleは12月29日、Androidのネットワークスタックを耐量子化する計画を公表しました。対応するAndroid 12以降の端末では、2027年1月中にGoogle Playシステムアップデート経由で、ConscryptのTLS 1.3鍵交換の既定優先順位が現在のX25519、P-256、P-384から、X25519MLKEM768、P-384、X25519、P-256へ変わります。対象はHttpsURLConnectionや、既定のTLS設定で使うOkHttpなどConscryptベースの経路です。WebView、HttpEngine、Cronet、ChromeではML-KEM対応が2024〜2025年に先行して展開済みで、楕円曲線側でP-384をX25519とP-256より優先する変更は初期展開の段階にあるとされています。

狙いは「記録しておいて後で解読する」攻撃への備えで、鍵交換を先に耐量子化して機密性を守り、認証側は後段に回す順序です。古典方式へのフォールバックでもP-384を優先し、256ビット側から畳んでいく方針が共通しています。

## 認証側は後段　その間はP-256の公開CAを信頼停止

サーバ認証の耐量子化は2027年内の二段階です。2027年初頭にプライベートなML-DSAトラストアンカーへの対応が入り、同年後半にMerkle Tree Certificates（MTC）ベースの耐量子トラストストアが予定されています。公開Web PKI側でML-DSA証明書をそのまま配るのではなく、私設アンカーとMTCで受ける設計です。

その間の古典側の安全策として、Chromeの2027年3月の移行後まもなく、ECDSA P-256を使う公開CAのルート証明書と中間証明書の信頼を停止します。リーフ証明書は当面受け入れますが、P-384への移行が強く推奨されています。サーバ側は証明書チェーンがP-256の公開CAに依存していないかを確認し、P-384 ECDSAかRSAのチェーンへ移す必要があります。P-384に未対応の古い端末との互換が要る場合は、RSAチェーンの併用が案内されています。

## 継承の境界　既定スタックは自動、カスタムTLSとピンニングは自動でない

この計画で実務上いちばん効くのは、プラットフォーム更新を自動継承する範囲の境界です。既定のネットワークスタックを使うアプリは、端末側の更新でそのまま恩恵を受けます。一方、カスタムのSSLSocketFactoryやX509TrustManagerの上書き、BoringSSLやOpenSSLを同梱するカスタムTLSライブラリ、静的な証明書ピンニングは、プラットフォーム更新を自動継承しません。Googleは、CAローテーションや将来のMTCを妨げる静的ピンニングを避け、2027年3月までにピンの棚卸しを終えるよう求めています。

サーバ側にも作業が残ります。X25519MLKEM768の鍵交換はクライアントとサーバの両対応が前提で、サーバ、CDN、ロードバランサー、TLS終端が複数パケットに分かれるClientHelloを正しく処理できるかの確認が要ります。鍵交換グループや署名アルゴリズムの変化を、ボット対策やDoS対策のファイアウォールが弾かないかも確認対象です。Googleは、Googleシステムサービスの公開ベータにテスト端末を登録し、1月の本格展開前にTLS変更を試す手順を案内しています。

つまり「Androidが移行した」と「実際の接続が耐量子化した」の間には、アプリが既定スタックに乗っているか、ピンニングやカスタムTLSで継承を切っていないか、サーバとCDNが対応しているか、という三つの条件が残ります。移行の主張を後から検証するなら、OSの版数ではなく、この三条件の充足率が証拠になります。
