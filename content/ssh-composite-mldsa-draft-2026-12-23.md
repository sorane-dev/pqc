---
type: article
title: "SSHの複合ML-DSA署名、IETFワーキンググループ草案が改訂版-04に"
description: "SSH認証にML-DSAと楕円曲線署名を組み合わせる草案 draft-ietf-sshm-composite-sigs が12月23日に改訂版-04となった。方式は2つで、どちらも両方の署名の検証を要する。"
timestamp: '2026-12-23'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [ssh, signatures, standards, implementation]
sources:
  - resource: "https://datatracker.ietf.org/doc/draft-ietf-sshm-composite-sigs/history/"
    title: "History for draft-ietf-sshm-composite-sigs（IETF Datatracker）"
---

## 改訂が続くSSH複合署名の草案

SSHに耐量子複合署名を組み込むIETF Secure Shell Maintenance（SSHM）ワーキンググループの草案 draft-ietf-sshm-composite-sigs が、12月23日に改訂版-04となりました。21日に改訂版-02と-03が続けて出ており、仕様の詰めが進んでいる段階です。まだRFCではなく、ワーキンググループ文書として議論中です。

草案が定める方式は2つです。ML-DSA-44とEd25519を組み合わせる `ssh-mldsa44-ed25519` と、ML-DSA-87とECDSA P-384を組み合わせる `ssh-mldsa87-p384` で、いずれも複合ML-DSAの共通仕様をSSHのアルゴリズム識別子に対応付けます。

## 認証鍵の移行として見る

複合署名では、ML-DSAと楕円曲線の両方の署名が検証できなければ認証は成立しません。どちらか一方の方式や実装に問題が見つかっても、もう一方で安全性を保つ狙いです。構成要素の鍵素材を複合鍵と単独鍵の間で再利用してはならないことも定められています。

これは接続ごとの[鍵交換](term-ssh-key-exchange.md)とは別の、利用者・ホスト認証の鍵の移行です。SSHの鍵交換で耐量子ハイブリッド方式が選ばれていても、認証鍵が従来方式のままなら、署名偽造への備えは別途必要になります。鍵の配布や許可ポリシーを運用している組織は、認証鍵の方式を棚卸しの項目として分けて持つことが前提になります。
