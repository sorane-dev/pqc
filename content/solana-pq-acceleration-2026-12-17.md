---
type: article
title: "Solana、PQC資産保護とコンセンサス安全性を2027年2月へ前倒し"
description: "Solanaは2026年12月17日、耐量子の資産保護とコンセンサス安全性の目標をどちらも2027年2月へ前倒しすると発表しました。資産保護は約1か月、コンセンサス安全性は約9か月の前倒しです。実施済みではなく将来目標です。"
timestamp: '2026-12-17'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [digital-assets, signatures, migration]
sources:
  - resource: "https://solana.com/news/solana-accelerates-post-quantum-roadmap-to-february-including-consensus"
    title: "Solana公式発表「Solana Accelerates Post-Quantum to February, Including Consensus」（2026年12月17日）"
---

Solanaのコア開発者は2026年12月17日、耐量子の資産保護とコンセンサス安全性のどちらも2027年2月を目標にすると発表しました。資産保護は従来目標から約1か月、コンセンサス安全性は約9か月の前倒しです。これは実施済みの事実ではなく、自己申告の将来目標です。

背景として、Falcon-512、[ML-DSA](term-ml-dsa.md)-44、SLH-DSA-128sを使った耐量子プロトタイプクラスタが高TPSで持続稼働したことと、性能面の余裕が挙げられています。

## 計画の内訳

資産保護では、2027年2月にメインネットでネイティブな耐量子署名を開始し、まずML-DSA-44からEd25519への移行を可能にする計画です。自己保管ウォレットではボタン操作で移行でき、取引所やカストディアンの資産は自動移行されるとしています。70以上のチームが参加するワーキンググループが2月目標に取り組んでいるとのことです。

コンセンサス安全性では、SIMD-0772によりAlpenglowコンセンサスに耐量子の層を追加し、楕円曲線暗号が破られても確定済みブロックを巻き戻せない「post-quantum finality」を実現する計画です。コンセンサス自体の暗号をハッシュベース署名で置き換えるQuantumglowは、2027年末目標のままです。

## 含意

資産の署名だけでなく、確定済み履歴の巻き戻し防止まで前倒し対象に含めた点が、他のチェーンの移行計画と比べた特徴です。ただし移行は利用者とカストディアンの実行が前提であり、2027年2月時点でどこまで移行が進むかは別問題です。目標の達成可否は、2027年1月のトランザクションサイズ拡大など前提ステップの進捗で判断することになります。
