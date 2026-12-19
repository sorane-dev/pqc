---
type: article
title: "Ethereum、Hegotáを耐量子アカウント移行に絞り込み——EIP-7851・8151を採用予定に"
description: "Ethereumのコア開発者は2026年12月17日の会議で、次々期アップグレードHegotáの範囲を耐量子署名へのアカウント移行に絞り、EIP-7851とEIP-8151を採用予定（Scheduled for Inclusion）とし、他の20提案を見送りました。メインネット日程は未定です。"
timestamp: '2026-12-17'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [digital-assets, signatures, migration]
sources:
  - resource: "https://ethereuminstitutional.org/insights/hegota-narrows-to-post-quantum"
    title: "Ethereum Institutional「Hegotá narrows to post-quantum account migration」（2026年12月18日）"
---

Ethereumのコア開発者は2026年12月17日のAll Core Developers Execution会議（ACDE #251）で、次期アップグレードGlamsterdam（2027年1月26日メインネット目標を維持）の次に来るHegotáについて、耐量子署名へアカウントを移行できる変更を採用予定（Scheduled for Inclusion）とし、他の20提案を見送って範囲を絞り込みました。採用予定となったのは、アカウントの制御を元の署名鍵からアカウントコードへ移せるEIP-7851と、移行済みアカウントの署名に対するecRecoverの扱いを変えるEIP-8151です。移行後は、アカウントコードが明示的に許可しない限り元の鍵による署名は拒否されます。

Hegotáの組み込み耐量子署名はEthereum向けに設計されたハッシュベース方式leanSPHINCSです。NIST標準の[SLH-DSA](term-slh-dsa.md)や[ML-DSA](term-ml-dsa.md)、より大きい楕円曲線の検証を組み込むかは現時点では範囲外で、12月21日か22日に判断を求めるとされています。HSMがNIST標準方式しか支えない機関からは互換性の懸念が示されています。開発者向けテストネットは12月21日目標、仕様凍結は12月29日目標（保証なし）で、Hegotáのメインネット日程は未定です。

## 含意

これは範囲決定であり、稼働開始ではありません。ただし「元の鍵を無効化できる移行経路」と「契約側で旧鍵署名を受け付けない仕組み」を対で用意する点は、公開鍵が露出済みのアカウントをどう守るかという移行の核心に触れています。ウォレット・カストディ事業者には、ecRecoverだけに依存するサインインやpermitの経路の棚卸しが当面の作業として示されています。NIST標準方式の検証を組み込むかどうかが、機関利用のしやすさを左右する次の判断です。
