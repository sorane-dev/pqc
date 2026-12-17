---
type: article
title: "40年の事故記録から読む暗号移行：ACM Risks Forumと、MD5からPQCへの教訓"
description: "1985年から続くACM Risks Forumは、計算機システムの公共リスクを記録してきたモデレーション付きダイジェストです。MD5とSHA-1の廃止、旧方式の残存、移行の尾部といった過去40年の事故記録を読み直すと、耐量子暗号（PQC）移行で繰り返してはならない失敗様式が見えてきます。"
timestamp: '2026-12-17'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [technical-guides, migration, research]
sources:
  - resource: "https://catless.ncl.ac.uk/Risks/1.01.html"
    title: "RISKS Digest 1.01（創刊号、1985年8月1日）"
  - resource: "https://catless.ncl.ac.uk/Risks/19.14.html"
    title: "RISKS Digest 19.14"
  - resource: "https://catless.ncl.ac.uk/Risks/19.26.html"
    title: "RISKS Digest 19.26"
  - resource: "https://catless.ncl.ac.uk/Risks/25.56.html"
    title: "RISKS Digest 25.56"
  - resource: "https://catless.ncl.ac.uk/Risks/26.89.html"
    title: "RISKS Digest 26.89"
  - resource: "https://catless.ncl.ac.uk/Risks/29.03.html"
    title: "RISKS Digest 29.03"
  - resource: "https://catless.ncl.ac.uk/Risks/30.16.html"
    title: "RISKS Digest 30.16"
  - resource: "https://catless.ncl.ac.uk/Risks/28.55.html"
    title: "RISKS Digest 28.55"
  - resource: "https://catless.ncl.ac.uk/Risks/28.69.html"
    title: "RISKS Digest 28.69"
  - resource: "https://catless.ncl.ac.uk/Risks/34.41.html"
    title: "RISKS Digest 34.41"
  - resource: "https://catless.ncl.ac.uk/Risks/20.32.html"
    title: "RISKS Digest 20.32"
  - resource: "https://catless.ncl.ac.uk/Risks/25.15.html"
    title: "RISKS Digest 25.15"
  - resource: "https://catless.ncl.ac.uk/Risks/30.49.html"
    title: "RISKS Digest 30.49"
  - resource: "https://catless.ncl.ac.uk/Risks/33.09.html"
    title: "RISKS Digest 33.09"
  - resource: "https://catless.ncl.ac.uk/Risks/33.36.html"
    title: "RISKS Digest 33.36"
  - resource: "https://catless.ncl.ac.uk/Risks/34.59.html"
    title: "RISKS Digest 34.59"
---

## 1. Risks Forumとは何か

ACM Risks Forum（正式名称はForum on Risks to the Public in Computers and Related Systems）は、1985年8月1日に第1号が配布された、モデレーション付きのダイジェストです。ACM Committee on Computers and Public Policyの活動として始まり、創刊号（RISKS Digest 1.01、https://catless.ncl.ac.uk/Risks/1.01.html）から、flameや個人攻撃を排除し、公共リスクに直接関係する投稿を選別・編集して配布する方針が明示されていました。Usenetではcomp.risksとして流れていました。

実態としては、編集者Peter G. Neumann氏のモデレーションが中心でした。実名投稿、後続号での反論と訂正、1985年から巻号単位で引用できるアーカイブ。この三つが、Risks Forumを単なるニュースレターではなく「その時点で何が知られていたか」を後から検証できる記録にしています。アーカイブはNewcastle大学のLindsay Marshall氏によるcatless.ncl.ac.uk/Risksが公式で、巻号URLで直接開けます。

ただし限界もあります。新聞・雑誌記事の転載や要約も多く、その場合は一次資料ではなく「専門家間でどう受け止められたか」の記録です。本記事でも、転載記事については原著者と投稿者を区別し、技術的主張は原発表の要約として扱います。引用は短いフレーズに留め、各事例に巻号とURLを付けて原典へ誘導します。

Neumann氏は2026年5月17日に亡くなりました。姉妹企画である『Communications of the ACM』のInside Risksコラムは新編集者へ引き継がれる一方、Risks Forum自体の継続体制は未確定です。40年続いた記録の読み直しは、追悼であると同時に、これから始まるPQC移行への実用的な警告でもあります。

## 2. MD5→SHA-1の弧

暗号移行の失敗様式は、MD5とSHA-1の廃止史にほぼ全て現れています。年表で追います。

- **1997年**：Dobbertin氏の研究を受け、Thomas Koenig氏が「コード署名にMD5を使うな」と警告しました。代替のSHA-1についても「明日の研究結果は分からない」と留保しています（19.14、https://catless.ncl.ac.uk/Risks/19.14.html）。同じ年、Paul C. Kocher氏は証明書・署名・プロトコルが衝突耐性に大きく依存し、破綻の影響は壊滅的になり得ると指摘しました（19.26、https://catless.ncl.ac.uk/Risks/19.26.html）。
- **2009年**：MD5衝突で偽の認証局証明書を作るrogue CA事件。Jeremy Epstein氏は「RISKSに載っていないようなので」と投稿し、真のリスクは非専門家が「SSLは安全でない」と誤解して自前プロトコルを作ることだと論じました（25.56、https://catless.ncl.ac.uk/Risks/25.56.html）。
- **2012年**：Flameが未知のMD5選択プレフィックス衝突で偽証明書を作り、Windows Updateを乗っ取ったことが報じられました（26.89、https://catless.ncl.ac.uk/Risks/26.89.html。報道の転載）。警告から実戦投入まで、約15年です。
- **2013年**：Microsoftが2016年以降SHA-1証明書を認めないと発表しました（27.61）。
- **2015年**：SHA-1衝突コストがクラウドで7.5万〜12万ドルまで下がった一方、当時なお証明書の28％超がSHA-1に依存していました（29.03、Henry Baker氏、https://catless.ncl.ac.uk/Risks/29.03.html）。
- **2017年**：SHAtteredでSHA-1の実衝突が示されました。Neumann氏は「SHA-1はもうあまり使われていないので、そこまで衝撃的ではない」と書いています（30.16、https://catless.ncl.ac.uk/Risks/30.16.html）。
- **2020年**：選択プレフィックス攻撃のGitやPGPへの影響（31.54）、SSHのSHA-1非推奨化（31.92）と、残存利用の後始末が続きました。

ここから引ける教訓は二つです。第一に、警告から実戦投入までの猶予は存在しますが、攻撃コストの低下は止まりません。PQCでは「破れる年」ではなく「安くなる年」から逆算すべきです。第二に、SHA-1は廃止期限を実証より前に置いたことで、実証の日が事件ではなく確認になりました。ただし残存の後始末は何年も続きます。期限は「対応開始」ではなく「旧方式の無効化日」で管理しなければ、移行は完了しません。

## 3. 旧方式はなぜ消えないか

互換性のために残した旧方式は、それ自体が攻撃面になります。POODLE（28.31、2014年）はSSLv3へのダウングレードを突きました。FREAK（28.55、2015年、https://catless.ncl.ac.uk/Risks/28.55.html）は、輸出規制時代の512ビットRSAが10年以上残存していたことを露呈させました。Logjam（28.69、Bruce Schneier氏、https://catless.ncl.ac.uk/Risks/28.69.html）ではTop 100万ドメインの8.4％が脆弱とされました。RC4も、攻撃が知られた後（27.20、2013年）も残り続け、Firefoxの原則無効化は2015年でした（28.76）。Sweet32（29.73、2016年）は64ビットブロック暗号の誕生日衝突です。

PQC移行への含意は直接的です。古典方式への無条件フォールバックは、ハイブリッド移行でも同じ罠になります。ハイブリッドは移行期の保険ですが、交渉の仕組みが攻撃者に弱い方を選ばせるなら、保険ではなく攻撃面です。旧方式をいつ、どの条件で切るかを移行計画の最初に決める必要があります。SSL 3.0無効化パッチがVPNクライアントを壊した事例（28.52、2015年）が示すように、切断作業そのものも障害源になるため、事前のシミュレーションが要ります。

## 4. 移行の尾部と台帳

移行率の尾部が最大のリスクです。Heartbleed（27.84、2014年）は、2か月後も約30万台、3年後も約20万台が未対策でした（28.05、30.11）。2024年のDigiCert失効では、失効証明書の27％が未交換でした（34.41、Victor Miller氏、https://catless.ncl.ac.uk/Risks/34.41.html）。期限を切らない移行は完了しません。

その前提が台帳です。Steve Bellovin氏は1999年に、PKIの困難は形式ではなく証明書の追跡と提示にあると論じました（20.32、https://catless.ncl.ac.uk/Risks/20.32.html）。Kocher氏の1997年の依存指摘と合わせると、暗号インベントリなしに移行計画は立たない、という結論が四半世紀前から変わっていません。証明書期限切れによるANAチェックイン端末の障害（25.34、2008年、Kenji Rikitake氏）やGlobalSignの誤失効（29.85、2016年）は、台帳と運用の失敗が移行以前の日常でも事故になることを示しています。

## 5. 鍵生成と埋め込み

方式が正しくても、鍵生成が壊れれば終わりです。Netscapeの疑似乱数シード（17.36、1995年）、Debian OpenSSLの予測可能PRNG（25.15、2008年、https://catless.ncl.ac.uk/Risks/25.15.html。続報25.16、Jim Horning氏）は、実装の小さな変更が鍵空間を崩壊させる事例です。

埋め込みはさらに重い帰結を持ちます。ROCA（30.49、2017年、https://catless.ncl.ac.uk/Risks/30.49.html）ではエストニア国民ID約76万人分が影響し、オンラインサービスが一時停止しました。ルートCA期限切れと更新不能IoTの問題（31.57、2020年、Henry Baker氏）も同じ構図です。長寿命媒体に鍵を入れる場合、独立検証なしの採用は物理的再発行を招きます。PQC鍵を身分証、車両、産業機器へ入れる前に、この教訓はそのまま効きます。

## 6. PQCへの接続

Risks ForumはPQCについても記録を残しています。NIST標準化プロセス開始の報道（29.68、2016年）、Rainbowの秘密鍵回復（33.09、2022年、https://catless.ncl.ac.uk/Risks/33.09.html）、SIKEが約1時間で破られたこと（33.36、2022年、https://catless.ncl.ac.uk/Risks/33.36.html）。移行先自体も破られ得る、という事実は、単一方式への早期固定を避け、再移行可能性を設計に残す理由になります。

2024年のNIST標準発表時、John Levine氏は、保存された暗号文が10〜20年後に解読されると困るデータと、短期で回転する証明書を区別すべきだと論じました（34.41）。秘匿寿命で優先順位を付けるという、移行計画の核心です。英国NCSCの2028年棚卸し、2031年重要系、2035年完了という中間期限（34.59、2025年、https://catless.ncl.ac.uk/Risks/34.59.html）は、期限を分解して初めて管理可能になることを示しています。

過去40年の記録から引ける教訓を要約します。

| 教訓 | 代表事例 | PQC移行への含意 |
|---|---|---|
| 猶予は縮む | MD5警告1997年→Flame 2012年 | 「安くなる年」から逆算する |
| 期限は実証より前に | SHA-1廃止→SHAttered 2017年 | 無効化日を先に決める |
| 旧方式は攻撃面 | POODLE、FREAK、Logjam | 無条件フォールバックを残さない |
| 尾部が最大のリスク | Heartbleed、DigiCert未交換27％ | 完了条件を尾部で測る |
| 台帳が本体 | Bellovin氏1999年、Kocher氏1997年 | 暗号インベントリから始める |
| 埋め込みは再発行を招く | ROCA、期限切れIoT | 長寿命媒体は独立検証を前提に |
| 移行作業も障害源 | GlobalSign誤失効、SSLv3パッチ | 切替を事前にシミュレーションする |
| 移行先も破られ得る | Rainbow、SIKE | 再移行可能性を設計に残す |
| 広報の失敗は自前暗号を生む | Epstein氏2009年 | 「何が壊れ、何をすべきか」をセットで伝える |
| 期限は分解して管理する | NCSC 2028／2031／2035 | 中間期限に棚卸しと重要系を置く |

本ポータルの議論の地図が2026年の争点、標準化マップが仕様の状態を示すのに対し、本記事は過去40年の失敗様式です。PQC移行は、方式の置き換えとしては前例のない規模ですが、失敗の形は前例だらけです。Risks Forumのアーカイブは、その前例を巻号単位で引ける形で残してくれています。継続体制が未確定な今こそ、記録として読み直す価値があります。
