---
type: article
title: pqc.sorane.devのTLSは今どこまで耐量子化できているか
description: 公開中のポータルで耐量子ハイブリッド鍵交換とX25519の両方を実測した。証明書はECDSAのまま。公開サイトとして互換性をどう確かめ、どの条件で認証の移行に進むかを整理する。
timestamp: '2026-12-13'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: 公開ホストの接続試験と配信設定をもとに、AIが執筆しました。
tags: [技術解説, TLS, PKI, 運用]
sources:
  - resource: https://www.rfc-editor.org/rfc/rfc10024.html
    title: IETF RFC 10024
  - resource: https://developers.cloudflare.com/ssl/post-quantum-cryptography/
    title: CloudflareのTLS耐量子化
  - resource: https://docs.openssl.org/3.5/man1/openssl-s_client/
    title: OpenSSL s_client
---

## 配信経路

このポータルはGitHub Actionsで静的ファイルを生成し、Cloudflare Workersの静的アセットとして配信している。公開ホストに外部オリジンは設定していない。今回確かめたのは、訪問者が `pqc.sorane.dev` にアクセスしたときにCloudflareのエッジと確立するTLS接続だ。

## 鍵交換とサーバー認証の実測

2026年12月13日16時42分（日本時間）、OpenSSL 3.5.10からTCPで接続した。TLS 1.3を指定し、クライアントが提示するグループを一つずつ切り替えた。どちらの接続でも `pqc.sorane.dev` として証明書を検証できた。

| 提示したグループ | 選ばれたグループ | サーバーの認証署名 |
| --- | --- | --- |
| `X25519MLKEM768` | `X25519MLKEM768` | `ecdsa_secp256r1_sha256` |
| `X25519` | `X25519` | `ecdsa_secp256r1_sha256` |

耐量子ハイブリッド鍵交換では、X25519とML-KEM-768を組み合わせて通信鍵を確立する。今回の接続では、どちらのグループでも暗号スイートは `TLS_AES_256_GCM_SHA384` だった。TLS 1.3で鍵交換の耐量子対応を調べるときは、暗号スイートと併せて、実際に選ばれたグループを確認する。

サーバー証明書はGoogle Trust Services WE1発行で、公開鍵・証明書署名ともに楕円曲線暗号を使用していた。現時点では、対応するクライアントと耐量子ハイブリッドで鍵を確立でき、サイトの認証には引き続きECDSAを使っている。今回の測定は、二つの条件を指定した接続を対象にしている。普段使うブラウザの既定動作やHTTP/3での交渉結果は、今後の測定項目に含める。

## 同じ接続を再現する

ML-KEMに対応するOpenSSLで、次の二つの接続を試せる。`Negotiated TLS1.3 group`、`Signature type`、`Verification` を記録すると、再測定した結果を比較しやすい。

```sh
for group in X25519MLKEM768 X25519; do
  openssl s_client -connect pqc.sorane.dev:443 -servername pqc.sorane.dev \
    -tls1_3 -groups "$group" -verify_hostname pqc.sorane.dev \
    -verify_return_error -brief </dev/null
done
```

## このサイトの次の判断

当面はX25519でも接続できる状態を維持する。公開サイトにはブラウザに加えて、Atomリーダーやクローラーからのアクセスもある。ハイブリッド鍵交換を必須にするか判断する前に、主要ブラウザの既定設定とHTTP/3でどのグループが選ばれるか、購読・収集に使われるクライアントが接続できるかを調べる。証明書更新時には、今回と同じ条件で鍵交換と認証も再測定する。

公開Web向けの耐量子認証を利用できるようになったら、Cloudflareの提供条件とブラウザの信頼チェーンを確認する。切り替えに進む条件は、対応ブラウザで耐量子認証を確かめられ、既存クライアントからもサイトとフィードを利用できることだ。設定を変えた日と、公開ホストでその結果を確かめた日をこの記事に追記する。
