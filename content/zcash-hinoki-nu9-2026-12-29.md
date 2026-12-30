---
type: article
title: "Zcash、耐量子証明Hinokiを発表　Ironwoodの資金移行なしでNU9へ"
description: "12月29日、Zcashの開発チームZakuraは、楕円曲線ベースのゼロ知識証明をハッシュベースのHinokiへ置き換える設計を発表した。既存のIronwoodプールはそのまま使え資金移行は不要とされるが、監査は始まったばかりでNU9の有効化時期は確定していない。"
timestamp: '2026-12-29'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [digital-assets, signatures, migration, research]
sources:
  - resource: "https://www.coindesk.com/tech/2026/12/29/zcash-unveils-hinoki-upgrade-to-further-protect-private-payments-from-quantum-computers"
    title: "Zcash unveils 'Hinoki' upgrade to further protect private payments from quantum computers（CoinDesk）"
  - resource: "https://crates.io/crates/zakura-hinoki"
    title: "zakura-hinoki 0.5.0（crates.io、実験的証明システムと明記）"
---

## 証明の土台を楕円曲線からBLAKE2ベースへ

Zcashのフルノード開発チームZakura（Project TachyonとValar Group）は12月29日、Shielded Labsらと開発した耐量子ゼロ知識証明システムHinokiを発表しました。次期ネットワークアップグレードNU9への組み込みが計画され、現在Ironwoodプールのシールド支払いで使われている楕円曲線ベースの証明を、BLAKE2を基盤とするハッシュベースの証明へ置き換えます。新しいプールを作るのではなく既存のIronwoodがそのまま機能し、保有資金は移行なしに使えると説明されています。Ironwoodには流通量の約26%にあたる約440万ZECが入っていると報じられています。

開発者側の測定では、標準的な支払いの証明は約68KiBで、iPhone 16eでの生成が約529ミリ秒、検証が約42ミリ秒とされています。証明サイズは現行より大きくなりますが、生成速度は現行方式より速いという主張です。シールド支払いの認可には、証明の中でハッシュベース署名を検証するBonsai Liteが併せて設計されています。

## 監査開始直後で、有効化はまだ確定していない

ハードウェアウォレット向けには、旧資金をBonsai Lite公開鍵に紐づく新アドレスへ移すKey Switchトランザクションが用意され、Ledgerでは約15分、Keystoneでは2分未満の計算で済むとされています。以後の支払いは証明生成ではなくBonsai Lite署名だけで済み、支出鍵はデバイスから出ない設計です。

ただし12月28日にzkSecurityがRust実装の、OtterSecが回路側の監査を始めたばかりで、監査結果や形式検証の完了は公表されていません。公開されているzakura-hinokiクレート自体も「実験的」と明記されています。NU9については1月が目標と報じられていますが、有効化ブロックは未定とされ、発表時点で確定した日程はありません。次の確認点は、監査結果とNU9の有効化条件がどう示されるかです。
