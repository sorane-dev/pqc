---
type: article
title: "2026年PQC議論の地図：鍵交換の次に残った五つの争点"
description: "2026年に公開の場で交わされた耐量子暗号（PQC）の議論を横断すると、争点は鍵交換の置き換えから、認証、承認制度、サイズ、棚卸し、そしてタイムラインの不確実性へ移っていました。標準化マップが仕様の状態を示すのに対し、本記事は議論の争点移動を追います。"
timestamp: '2026-12-17'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [technical-guides, standards, migration, research]
sources:
  - resource: "https://www.cryptrec.go.jp/report/cryptrec-mt-1510-2026.pdf"
    title: "CRYPTREC PQCリスト検討タスクフォース議事概要"
  - resource: "https://datatracker.ietf.org/doc/minutes-125-plants-202603160830/01/"
    title: "IETF 125 PLANTS WG議事録"
  - resource: "https://datatracker.ietf.org/meeting/127/materials/minutes-127-plants-00"
    title: "IETF 127 PLANTS WG議事録"
  - resource: "https://datatracker.ietf.org/doc/minutes-126-saag/"
    title: "IETF 126 SAAG議事録"
  - resource: "https://cabforum.org/2026/05/21/2026-05-21-minutes-of-the-server-certificate-working-group/"
    title: "CA/Browser Forum SCWG議事録（2026年5月21日）"
  - resource: "https://cabforum.org/2026/10/22/2026-10-22-minutes-of-the-server-certificate-working-group/"
    title: "CA/Browser Forum SCWG議事録（2026年10月22日）"
  - resource: "https://rwpqc.sandboxaq.com/"
    title: "Real World PQC 2026"
  - resource: "https://rwc.iacr.org/2026/program.php"
    title: "Real World Crypto 2026プログラム"
  - resource: "https://link.springer.com/book/10.1007/978-3-032-28946-9"
    title: "MAgiCS 2026プロシーディング"
  - resource: "https://w3c.github.io/vc-wg/minutes/2026-12-09.html"
    title: "W3C VC WG議事録（2026年12月9日）"
  - resource: "https://www.sigsac.org/ccs/CCS2026/program/keynotes.html"
    title: "CCS 2026基調講演"
  - resource: "https://2026.openssl-conference.org/programme"
    title: "OpenSSL Conference 2026プログラム"
  - resource: "https://www.cryptrec.go.jp/report/cryptrec-mt-1550-2026.pdf"
    title: "CRYPTREC PQCリスト検討タスクフォース第5回議事概要"
  - resource: "https://indico.dns-oarc.net/event/58/contributions/1256/attachments/1208/2612/Measuring%20PQ%20DNSSEC%20performance%20at%20Cloudflare.pdf"
    title: "Measuring PQ DNSSEC performance at Cloudflare (DNS-OARC 47)"
  - resource: "https://blog.apnic.net/2026/11/16/hot-topics-in-dns-from-dns-oarc-47/"
    title: "Hot topics in DNS from DNS-OARC 47 (APNIC Blog)"
  - resource: "https://zeroknowledge.fm/podcast/402/"
    title: "Zero Knowledge Episode 402 - The Quantum Question"
  - resource: "https://datatracker.ietf.org/meeting/126/materials/minutes-126-tls-202607241400-00"
    title: "IETF 126 TLS WG議事録"
  - resource: "https://mailarchive.ietf.org/arch/msg/plants/vVy45SBYJirbBRgf3ewPrNR8Vmo/"
    title: "PLANTS WG Merkle Tree Certificates WGLC告知"
  - resource: "https://blog.phoenixrd.com/post-quantum-mls/"
    title: "Post-Quantum MLS (SlimMLS著者解説)"
---

本ポータルの標準化マップは、どの仕様がどこまで進んだかという「状態」を示しています。本記事はその裏側、2026年に公開の会合で何が争われ、何が決まり、何が決まらなかったかという「争点の移動」を追います。素材は議事録、逐語録、プロシーディングなど公開資料です。IETF議事録の一部はAIによる再構成・自動生成を含むため、本記事で引く投票数と発言は公式議事録の人間記録部分、発表スライド、録画、メーリングリストで照合したものに限っています。

## 会合マップ

| 時期 | 会合 | 争点 | 公開資料 |
|---|---|---|---|
| 3月 | RWPQC／Real World Crypto（台北） | 鍵交換の次は認証と複雑系 | プログラム、動画 |
| 3〜11月 | IETF PLANTS WG（125〜127） | 証明書の作り替え（MTC） | 議事録 |
| 5月 | MAgiCS 2026（ローマ） | CBOMとアジリティの競合 | プロシーディング全巻 |
| 5〜10月 | CA/Browser Forum SCWG | ML-DSA証明書の棚上げ | 公式議事録 |
| 7月 | IETF 126 SAAG／TLS WG | PQ認証のSカーブ、複合対二重証明書 | 議事録 |
| 7〜10月 | CRYPTREC PQCリスト検討タスクフォース | 日本のリストに何を載せるか | 議事概要PDF |
| 10月 | ICANN87 SSAC、OpenSSL Conference | DNSSEC声明、APIと認証 | 逐語録、スライド |
| 11月 | DNS-OARC 47、3GPP SA3#131、OpenIDワークショップ | 実測、SUCI、JWKS未知鍵 | レポート、TDoc一覧、スライド |
| 12月 | W3C VC WG | 噂駆動の加速審査決議 | 議事録 |

## 1. 鍵交換から認証へ

2026年の議論を一言で言えば、鍵交換は「進んだ側」に入り、認証が残りました。3月のRWPQC／Real World Crypto（台北）では、Dustin Moody氏（NIST）、BSI、Google、Cloudflare、Signal、AWSなどが同席し、争点は証明書と複雑系へ移っていました。Bas Westerbaan氏は、Tranco上位100万サイトの41%が耐量子鍵合意に対応する一方、証明書は選択肢が乱立し、Merkle Tree Certificates（MTC）が本命だと報告しています。主催がSandboxAQである点は、ベンダー色として割り引いて読む必要があります。

7月のIETF 126 SAAGでは、David Benjamin氏が構造的な問題を提示しました。更新済みクライアントが古典証明書を受け入れ続ける限り、量子攻撃者は偽造で割り込めます。PQ-HSTS、複数証明書の交渉といった案は、複雑さとパーサ安全性への反論を受けました。TLS WGでは二重証明書と複合ML-DSAの投票があり、複合のみ支持が53対8（無意見17）、二重のみ支持が8対51（無意見12）でした。Sophie Schmieg氏の整理は鋭いものでした。「ハイブリッドはPQCへの移行手段ではなく、強い方に合わせるための安全機構であり、この二つの目的の混同は非常に危険だ」。本ポータルのTLS複合ML-DSA記事がラストコールの論点を扱うのに対し、ここで見えるのは「なぜ二重証明書が退けられたか、そして複合でもダウングレードは解けない」という前段です。

答えは二方向に割れました。一つはPLANTS WGのMTC、すなわち証明書を小さくするのではなく作り替える方向です。125でWG化され、126ではTrust Anchor IDを載せるX.509属性値の型が24対1（無意見16）でRELATIVE-OIDに決まり、127ではChromeが2027年にMTC CAの申請受付を開始する計画やOpenSSLの機能ブランチが報告されました。Dennis Jackson氏は進捗を肯定的に評価しつつ、ラストコール前に数か月「寝かせる」選択肢も提示しました。失効は別文書化の方向に支持が集まり、中核文書はその後ワーキンググループ・ラストコールに入っています（2027年1月18日締切）。もう一つは従来型X.509の拡張ですが、CA/Browser ForumではML-DSAを許可するballotが静かに棚上げされました。5月にGurleen Grewal氏は「従来型X.509が移行の一部という前提は共有されていない」と明言し、9月の対面会合では「進展なし」が報告され、10月には追跡リストから削除されました。否決ではなく棚上げ、というのが2026年のWeb PKIの姿です。

## 2. 方式選定から承認制度へ

方式が標準化されても、「誰が何を認めるのか」は残ります。IETF CFRGは複数KEMの仕様化ではなくセキュリティ考慮事項の文書群へ舵を切り、ML-KEMとFrodoKEMの文書採用まで進みました。しかし「CFRG文書は承認を意味するのか」は未解決で、LAMPS憲章がNIST承認かCFRG精査済みのみを対象とするため、FrodoKEMは保留が続いています。IPSECMEでは未採用ドラフトへの規範参照が問題化しました。

日本ではCRYPTRECのPQCリスト検討タスクフォースが7月から10月に5回開かれ、発言者名付き議事概要が公開されています。2026年3月改定で新設されたPQCリストにはML-KEM-768とML-KEM-1024が載りましたが、その先が争点でした。漆嶌賢二氏はML-DSA-44を一律に外すと「政府が調達できる製品が存在しない状況」になると懸念し、杉本貴之氏は表2は「選んでおけば将来も安心」という厳格基準であるべきだと主張しました。ML-KEM-512は載せない方向となり、ML-DSA-44は保留が続いた末、第4回で表2掲載の方向に概ね合意し、第5回で意見公募案として掲載することになりました。ただし意見公募ではCategory 1・2の取扱いについて特に意見が求められ、安全性評価も未完了のため最終確定ではありません。NTRUのヒアリングとLMS・XMSSの評価対象追加が決まり、ハイブリッドの取扱いは議論が十分に進んでいないとして意見公募の対象外とされました。意見公募の結果と最終改定は、2026年12月17日時点で公表が確認できていません。EU側ではANSSIの移行ロードマップと製品認証戦略が11月のEuropean Cyber Weekで示され、承認と認証をどう接続するかが論点でした。方式の優劣ではなく、リスト、憲章、認証という制度の側が移行速度を決め始めています。

## 3. サイズがプロトコルを壊す

署名と鍵の大きさは、抽象論ではなく運用の破綻として現れました。DNSSECではML-DSA-44の応答がUDPに収まらず、DNS-OARC 47でCloudflareが発表した実測では、大応答はUDPで確実に運べず、TCPフォールバックもミドルボックス遮断や未実装で不確実、権威サーバ側は接続の確立・切断のオーバーヘッドと状態の爆発で壊れる、と問題提起されました。これを受けたGeoff Huston氏のレポートは、TCPが現状クエリの1%未満であるのに対しDOビット付きは約60%に達するとして、負荷分散とセッション維持の設計変更を迫ると論じています。ICANN87のSSAC作業セッションでは、Russ Housley氏が「まだ早い」から「始める時期」への転換を主張し、Geoff Huston氏は「相容れないのではない、応答が大きいだけだ」と問題を再定義しました。本ポータルのRIPE 93記事が実装と実測を扱ったのに対し、こちらは声明形成とガバナンスの側です。

同じ構図は各所にあります。MLSでは、SlimMLS著者らの解説によればML-KEM-768とML-DSA-44の組み合わせでも1,000人グループへの参加時ダウンロード量は6.3MBに達し、ハッシュ参照で圧縮するSlimMLSのWG採用が19対0（無意見1）で支持されました。IKEv2ではClassic McElieceの1MB超の鍵の断片化が実測され、5GのSUCIではML-KEM-512案にBSI、Huawei、IDEMIA、Orangeが反対し、NTTドコモは端末の任意対応を「ユーザー体験は改善しない」と批判して、結論は延期でした。OpenIDのワークショップでは、ML-DSA鍵を1つ足したJWKSで既存の依拠当事者が壊れ、46ライブラリ中19件がJWKS全体を落とした調査が示され、未知鍵の無視を適合性テストで試験することで合意しました。対策はMTC、MTLモード、SlimMLSのような構造変更か、運用の作り替えか、という二択に収束しつつあります。

## 4. 棚卸しとアジリティの本体化

移行の本体が暗号の置き換えではなく棚卸しと差し替え可能性だ、という認識は、2026年に研究テーマとして制度化されました。5月のMAgiCS 2026は移行実務を主題にした初のワークショップで、プロシーディング全巻がオープンアクセス公開されています。CBOMの標準化と実践、署名サイズの測定、intent-based APIなどが競合するアプローチとして並び、合意形成の途中であることがそのまま記録されています。

実装側ではOpenSSL Conference 2026で、Mike Ounsworth氏がPQC標準化のボトルネックと「口論」を振り返り、アジリティ層のAPI設計、libOQS統合、FIPS 140-3との衝突が議論されました。PQCAではPQC対応レジストリを自己申告で作るか実測するかで意見が分かれています。本ポータルで紹介したFIDOの暗号アジリティ文書も、この流れの中にあります。「アジリティ」と言い換えて待つのか、実際に差し替え可能な設計と棚卸しを回すのか。その差が2027年以降の移行速度を決める、というのが各会合に共通する含意でした。EU研究5件の記事で見た「解読・実装・プロトコル」の3層投資も、この中間層の不足への手当てとして読めます。

## 5. タイムライン不確実性への反応の分裂

量子コンピュータの到来時期をどう置くかで、反応は割れました。zkSummit 14ではJustin Drake氏が、見積もりの引き下げを受けて「2030年時点で量子コンピュータ出現の確率は約10%でも高すぎる。実効Q-Dayを置いて、それ以前に移行を終えるべきで、だから2029年という期限になる」と述べ、Dan Boneh氏は「2029年は予測ではなく移行完了の目標年で、遅れても安全圏に収まるよう余裕を持たせた数字だ」と釘を刺しました。対照的にCCS 2026のTuring LectureでGilles Brassard氏は、PQCへの盲信はill-advisedだと警告し、数学的証明の不在を指摘しました。Sibos 2026については二次報道で、Q-Day見通しに2035年、2030年代初頭、（物理学者の予測の引用として）2029年と幅があったと伝えられています。

不確実性は標準化の速度にも直接作用しました。W3C VC WGは12月9日、楕円曲線弱体化の噂を受けて、Manu Sporny氏がP-256廃止計画と量子耐性スイート確定の加速を提案し、Phil Archer氏の提案で「1か月以内の加速horizontal review要請」が正式決議されました。ここで注意すべきは、弱体化は噂として扱われているもので、一次根拠は確認されていないことです。事実として書くのではなく、不確実性への制度的反応として読むべき事例です。IIWやBGINの記事で見たアイデンティティとブロックチェーンの議論も、同じ不確実性の中で優先順位を付け直す作業でした。

## まとめ

2026年のPQC議論は、鍵交換の置き換えという分かりやすい課題から、認証の作り替え、承認制度、サイズによる運用破綻、棚卸し、そして不確実性への反応という、制度と運用の問題へ移りました。個別の会合については、CRYPTREC、PLANTSとCA/Browser Forumの対、RWPQC、ICANNとDNS-OARCの対など、フォローアップレポートとして順次掘り下げていく予定です。
