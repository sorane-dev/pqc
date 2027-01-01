---
type: article
title: "Canton、ML-DSA-65署名をメインネットで有効化——発表から11日"
description: "金融機関向けブロックチェーンCantonは2026年12月19日、NIST標準のML-DSA-65署名をメインネットで有効化しました。12月8日の加速ロードマップ発表から11日での本番投入で、利用はオプトインです。"
timestamp: '2026-12-19'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [digital-assets, finance, signatures, migration]
sources:
  - resource: "https://canton.foundation/canton-network-fast-tracks-its-first-post-quantum-upgrade-for-onchain-finance/"
    title: "Canton Foundation「Canton Network Fast-Tracks Its First Post-Quantum Upgrade for Onchain Finance」（2026年12月18日）"
  - resource: "https://canton.foundation/accelerating-canton-networks-post-quantum-roadmap-ml-dsa-activation-in-december-2026/"
    title: "Canton Foundation「Accelerating Canton Network's Post-Quantum Roadmap」（2026年12月8日）"
---

金融機関向けブロックチェーンCanton Networkは2026年12月19日、Logical Synchronizer Upgrade（LSU）とSplice 0.10.6の展開により、NIST標準の[ML-DSA](term-ml-dsa.md)-65署名をメインネットで本番利用可能にしました。Canton Foundationが12月8日に加速ロードマップを発表してから11日での有効化で、12月14日にDevNet、15日にTestNetで先行有効化したうえでの本番投入です。背景には、12月2日に米NSAが国家安全保障システム運用者に耐量子暗号への移行加速を勧告したことが挙げられています。

利用はオプトインです。参加者は対応ウォレットへ資産を移すことでML-DSA-65署名を使え、ML-DSA-65対応のバリデーターと組み合わせると署名過程全体に保護が及びます。既存ウォレット・バリデーター上での鍵切替は2027年第1四半期、ML-DSA-87や[SLH-DSA](term-slh-dsa.md)-SHA2-128sなど追加の署名方式と耐量子暗号化は2027年前半、全方式のメインネット提供は2027年7月までが目標とされています。後段の具体名として、暗号化はX-Wing（ハイブリッド）と[ML-KEM](term-ml-kem.md)-1024、対称暗号はAES-128からAES-256への底上げ、ハッシュはSHA-256からSHA-384への強化、TLS 1.3の既定化が挙げられており、Canton側はこれらをCNSA 2.0水準への整合として位置づけています。

## 含意

有効化は「使えるようになった」段階であり、全参加者が移行したわけではありません。ウォレット、カストディ、HSM事業者ごとの対応と鍵移行が残ります。一方で、資産所有の記録方式を変えずに署名方式を追加できる設計により、月次更新や緊急の協調リリースで方式を差し替えられる[暗号アジリティ](term-crypto-agility.md)を実地で示した事例です。金融機関がオンチェーンで数十年単位の資産・義務を抱える前提では、方式切替の速さそのものが移行計画の評価軸になります。
