---
type: article
title: "Arcium、devnetを耐量子化：Falcon・ML-KEM・ML-DSAで4か所を置換、メインネットは2027年1月11日"
description: "秘匿計算ネットワークArciumは2026年12月22日、devnetの耐量子化を発表しました。クラスタの証明にFalcon-512、鍵合意と鍵回復にML-KEM-768、ノード間認証にML-DSA-87を使い、メインネットへの適用は2027年1月11日を予定しています。"
timestamp: '2026-12-22'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [digital-assets, migration, implementation, key-exchange, signatures]
sources:
  - resource: "https://www.arcium.com/blog/arcium-devnet-post-quantum"
    title: "Arcium「Arcium Devnet is now post-quantum」"
---

秘匿計算（MPC）ネットワークArciumは2026年12月22日、devnetを耐量子化したと発表しました。MPCの中核である秘密分散自体は情報理論的に安全だとして、従来暗号が残っていた4か所を置き換えた形です。クラスタが計算結果などを証明する集約BLS署名（BN254）は、フォールバックなしで撤去され、ノードごとのFalcon-512署名になりました。クライアントと実行環境（MXE）の鍵合意はX25519から[ML-KEM](term-ml-kem.md)-768へ移り、秘密鍵を単一ノードが見ないようMPCの中で鍵生成と復号を行います。鍵回復で使われていたX25519によるラッピングも、回復担当者とクラスタノードの間のペアワイズなML-KEM-768鍵に置き換わりました。ノード間の認証はEd25519から[ML-DSA](term-ml-dsa.md)-87へ移り、ノード間TLS 1.3の鍵交換は[X25519MLKEM768](term-x25519mlkem768.md)に限定されています。

移行の段取りも示されています。devnetではv0.20.0-rc.4で開発でき、既存の回路はそのまま動く一方、クラスタ署名がFalcon-512に変わるためMXEプログラムの再ビルドと再配備が必要です。ノード運用者はFalcon-512とML-KEMの鍵を生成して既存クラスタを移行する必要があります。メインネットは2027年1月11日まで現行のv0.16のままで、同日に耐量子版へ切り替える予定です。ML-KEM鍵への移行は現時点では任意（オプトイン）であり、発表は早期移行を強く勧めています。

含意は、秘匿計算のように「中核は量子安全でも周辺が従来暗号」という構成の棚卸しが具体化したことです。特に鍵回復のような、将来の解読で過去の暗号文まで遡って開いてしまう経路まで潰している点は、[HNDL](term-hndl.md)対策として署名や鍵交換の置換だけでは足りないことを示しています。一方で、これはdevnetでの実施であり、メインネット切替は予定の段階です。FalconはNISTの追加署名プロセスで標準化が進む方式であり、[ML-DSA](term-ml-dsa.md)とは別の署名方式を証明用に選んだ点も、方式選定が用途ごとに分かれる例といえます。
