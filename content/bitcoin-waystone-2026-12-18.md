---
type: article
title: "Bitcoin暗号更新案「Waystone」改訂版：将来の無効化仕組みを撤回し、P-521導入のしやすさを優先"
description: "Bitcoin開発者グループは2026年12月18日（日本時間）、暗号更新設計案の改訂版「Waystone」を公表しました。批判を受け、新暗号経路を将来無効化するTripwireとexpected disablingを削除し、SHRINCSバックアップの必須要件も外して、P-521導入のしやすさを優先する内容です。BIP番号はまだありません。"
timestamp: '2026-12-18'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [bitcoin, digital-assets, signatures, migration]
sources:
  - resource: "https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789"
    title: "Delving Bitcoin「Waystone: Bitcoin cryptography upgrade proposal」（2026年12月18日）"
  - resource: "https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338"
    title: "Delving Bitcoin「Design for a Bitcoin cryptography upgrade」前回案（2026年12月）"
---

Bitcoin開発者グループは2026年12月18日（日本時間）、暗号技術更新の設計案の改訂版「Waystone」をDelving Bitcoinフォーラムに公表しました。投稿者はPieter Wuille氏です。12月8日ごろに公表された前回案は10人の開発者の共同作業で、耐量子署名方式SHRINCSを柱に、楕円曲線P-521（secp521r1）を導入しやすさのための選択肢として組み合わせる設計でした。

改訂の要点は撤回です。前回案には、P-521への長期依存を避けるため、将来その経路を無効化する仕組み「Tripwire」と、無効化を前提とする設計（expected disabling）が含まれていました。Waystoneではこの二つを削除しました。あわせて、前回案で必須だったSHRINCSバックアップ経路も必須ではなくなり、任意の選択肢に後退しています。SHRINCSが推奨・必須化されたのではなく、逆に強制を外してP-521導入のしやすさを優先した改訂です。著者らは、移行は合意と普及なしには進まないとし、将来さらに強い暗号へ移る際の作業が複雑になる代償を認めたうえで、採用可能性を取ったと説明しています。

## 設計の中身

Waystoneは、BIP-0360で定義される新しい出力型P2MR（Pay-to-Merkle-Root）を使い、公開鍵の先頭バイトで署名方式を選択します。選べるのは、P-521のSchnorr型署名、ハッシュ型のSHRINCS、両者のハイブリッド、およびそれらに現在のsecp256k1を加えた型です。secp256k1単独は選べません。SHRINCSは公開鍵48バイト、ステートレス署名5,777バイトで、安全性はSHA-256に依存します。ML-DSAなどの格子型方式は、最近の格子暗号研究の進展や非ハッシュ型PQCの若さを理由に、現時点では採用しないとされています。

Waystone自体にBIP番号はまだなく、設計提案の段階です。構成要素のうちP2MRはBIP-0360、SHRINCSはBIP-0363として提案が存在しますが、活性化時期やソフトフォークの方式は確定していません。「Bitcoinが耐量子移行を決定した」のではなく、開発者グループが反発を受けて将来の無効化条項を撤回した、というのが正確な位置づけです。長期の暗号移行をどう約束するかという問題は、未解決のまま残されています。
