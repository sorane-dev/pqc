---
type: glossary-term
title: SSHの耐量子鍵交換
description: SSH接続の鍵交換を耐量子方式と従来方式のハイブリッドにする仕組み。OpenSSHではmlkem768x25519-sha256が既定。
profile: sorane-okf/0.3
term_id: ssh-key-exchange
tags: [ssh, key-exchange]
inDefinedTermSet: glossary/terms/index.html
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した用語解説です。
sources:
  - resource: https://www.openssh.com/pq.html
    title: OpenSSH・Post-Quantum Cryptography
---

SSHの耐量子鍵交換は、接続開始時の鍵交換に[ML-KEM](term-ml-kem.md)などの耐量子方式と[X25519](term-x25519.md)を組み合わせる[ハイブリッド鍵交換](term-hybrid-key-exchange.md)です。OpenSSHでは10.0から `mlkem768x25519-sha256` が既定になり、耐量子方式で接続できない場合に警告が出るようになっています。

これは通信の秘匿を守る鍵交換の移行であり、ホスト鍵やユーザー認証鍵の署名方式の移行とは別です。両方を確認する必要があります。
