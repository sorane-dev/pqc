---
type: article
title: Cloudflareが2027年のPQC移行計画を公表
description: "2027年に向けた方針で、公開Webの認証に使うMerkle Tree CertificatesとChromeでの試験を紹介した。"
timestamp: '2026-12-03'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [TLS, PKI, Cloudflare]
sources:
  - resource: https://blog.cloudflare.com/project-quantum-leap/
    title: Cloudflareの2027年の計画
---

## 2029年から2027年へ計画を前倒し

CloudflareはProject Quantum Leapで、全製品とそれを支える社内基盤にPQCを展開する目標を、従来の2029年から2027年へ前倒ししました。対象には鍵交換に加え、証明書による認証、署名付きトークン、管理用のSSHなどが含まれます。

- **2026年中**は、社内認証局など主要な基盤を対応させ、後続の展開に備えます。
- **2027年1〜3月期**は、公開Webで使うMerkle Tree Certificates（MTC）の発行を準備します。
- **2027年4〜6月期**は、社内・顧客向けインターフェースのJWT、TLS、SSHにも対象を広げる計画です。
- **2027年中**に、製品と社内基盤全体へ展開し、重要な供給事業者にも自社データの保護にPQCを使うよう求める方針です。

## 公開Webの証明書発行に向けた準備

MTCは、公開Webで耐量子のサーバー認証を提供するための仕組みです。同社はChromeとの試験を終え、2027年初めの初回発行を目標にしています。利用者側では、ブラウザーの対応、利用中の認証局からの発行、CDN側での提供がそろった段階で評価できます。

## 現在の接続と計画を照合する

発表では、Cloudflareからオリジンへの耐量子鍵交換と、私設CAを使うオリジン認証など、公開WebのMTC発行前に使える機能も紹介しています。利用組織は、鍵交換と認証について、どの区間で何を使っているかを記録できます。切り替えを判断する際には、[ドメイン向けの手順](cloudflare-2026-12-11.html)と使っている製品・設定の提供状況を照らし合わせます。
