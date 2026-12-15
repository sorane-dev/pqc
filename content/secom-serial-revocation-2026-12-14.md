---
type: article
title: "セコム系サーバー証明書、12月19日に一斉失効へ：何が起き、なぜ「5日ルール」が重いのか、今週やること"
description: "セコムトラストシステムズが発行したサーバー証明書の一部が、シリアル番号の作り方を理由に12月19日（土）に失効する。NIIとJPRSの証明書も含まれる。経緯、ブラウザ側が違反に厳しい理由、Xでの反応、運用担当者が今週すること。"
timestamp: '2026-12-14'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: MozillaのBugzilla、セコムトラストシステムズ・NII・JPRSの案内、CA/Browser Forumの文書、ブラウザ各社の発表、Xの公開投稿をもとに、AIが執筆しました。
tags: [technical-guides, pki, tls, operations, japan]
sources:
  - resource: https://bugzilla.mozilla.org/show_bug.cgi?id=2096366
    title: "Mozilla Bugzilla 2096366「SECOM: Predictable subscriber certificate serial numbers due to time-dependent seeding of SHA1PRNG」（セコムの報告と、12月10日のMozillaの判断を含む）"
  - resource: https://bugzilla.mozilla.org/show_bug.cgi?id=2104473
    title: "Mozilla Bugzilla 2104473「SECOM: Delayed revocation of TLS and S/MIME subscriber certificates」（遅延失効の報告、12月11日）"
  - resource: https://www.secomtrust.net/topics/2026/901277bb7b46884c55d60beaa938d94934c55b5a/
    title: "セコムトラストシステムズ「SSL/TLSサーバー証明書の一部におけるシリアル番号生成の不備と失効・切り替えのお願い」（12月12日）"
  - resource: https://certs.nii.ac.jp/news/20261212
    title: "NII UPKI電子証明書発行サービス「【重要】証明書の失効と再発行のお願い」（12月12日）"
  - resource: https://certs.nii.ac.jp/news/20261214-0
    title: "NII UPKI電子証明書発行サービス「再発行が必要な証明書を確認するツール「再発行対象チェッカー」を提供いたします」（12月14日）"
  - resource: https://gakunin.github.io/upki-reissue-checker/
    title: "UPKI 証明書 再発行対象チェッカー"
  - resource: https://jprs.jp/pubcert/info/notice/20261213-certificate-reissue.html
    title: "JPRS「サーバー証明書のシリアル番号に関するインシデントの発生に伴うサーバー証明書の失効対応に関するお詫びとご対応のお願い」（12月13日）"
  - resource: https://jprs.jp/pubcert/info/notice/20261214-certificate-reissue_1.html
    title: "JPRS「サーバー証明書のシリアル番号に関するインシデントの発生に伴うサーバー証明書の失効対応について（第2報）」（12月14日）"
  - resource: https://jprs.jp/pubcert/info/notice/20261214-certificate-reissue_2.html
    title: "JPRS「補足資料：ご利用中のサーバー証明書の確認方法」（12月14日）"
  - resource: https://www.sakura.ad.jp/corporate/information/announcements/2026/12/14/1968226526/
    title: "さくらインターネット「【重要】「さくらのSSL」JPRS社SSLサーバー証明書の失効に伴う再発行・更新のお願い」（12月14日、15日追記）"
  - resource: https://cabforum.org/working-groups/server/baseline-requirements/requirements/
    title: "CA/Browser Forum「TLS Baseline Requirements」v2.3.2（7.1.2.7、4.9.1.1、6.3.2）"
  - resource: https://wiki.mozilla.org/CA/Responding_To_An_Incident
    title: "Mozilla Wiki「CA/Responding To An Incident」（失効の期限、遅延失効の報告、大量失効への備え）"
  - resource: https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/
    title: "CA/Browser Forum「Ballot SC081v3: Introduce Schedule of Reducing Validity and Data Reuse Periods」"
  - resource: https://security.googleblog.com/2024/06/sustaining-digital-certificate-security.html
    title: "Chrome Root Program「Sustaining Digital Certificate Security - Entrust Certificate Distrust」（2024年6月27日）"
  - resource: https://groups.google.com/a/mozilla.org/g/dev-security-policy/c/jCvkhBjg9Yw
    title: "Mozilla「Mozilla's Decision on Entrust's Root CA Certificates used for TLS」（2024年7月31日）"
  - resource: https://security.googleblog.com/2025/05/sustaining-digital-certificate-security-chrome-root-store-changes.html
    title: "Chrome Root Program「Sustaining Digital Certificate Security - Upcoming Changes to the Chrome Root Store」（2025年5月30日）"
  - resource: https://bugzilla.mozilla.org/show_bug.cgi?id=1910322
    title: "Mozilla Bugzilla 1910322「DigiCert: Random value in CNAME without underscore prefix」（2024年）"
  - resource: https://x.com/tatary/status/2132319317815676949
    title: "X投稿 @tatary（12月14日）"
  - resource: https://x.com/smbd/status/2132315538399617024
    title: "X投稿 @smbd（12月14日）"
  - resource: https://x.com/higetomo/status/2132275027244638258
    title: "X投稿 @higetomo（12月14日）"
  - resource: https://x.com/wayama_ryousuke/status/2132283180459950081
    title: "X投稿 @wayama_ryousuke（12月14日）"
---

## まず、何が起きているのか

12月12日、認証局（CA）を運用するセコムトラストシステムズ（以下SECOM）が、「セコムパスポート for Web」の一部のサーバー証明書を12月19日（土）に失効させると発表した。同じ発行システムを使う国立情報学研究所（NII）のUPKI電子証明書発行サービスとJPRSのサーバー証明書発行サービスも対象で、NIIが12日、JPRSが13日に利用者へ再発行を求めている。

発端は10月末、Mozilla（Firefoxが信頼するCAを管理するルートプログラム）が、外部の研究者の報告をSECOMに伝えたことである。SECOMは11月23日にBugzillaで公開報告を始め、12月11日（日本時間）にMozillaの判断を受けて失効へ方針を改めた。

最初に誤解を解いておく。失効するのはCA自体ではなく、11月5日より前に発行された一部の証明書である。NIIは、秘密鍵の漏えいや署名の安全性の低下ではないと説明している。SECOMの報告も、問題はシリアル番号の生成に限られるとする。主題はPQCではないが、読者層が重なるため扱う。

## シリアル番号の何がいけなかったのか

シリアル番号は証明書1枚ごとの管理番号で、業界共通のルールであるBaseline Requirements（BR）は、暗号用の乱数生成器（CSPRNG）の出力を64ビット以上含めるよう求めている（7.1.2.7）。番号を予測不能にして、かつてMD5やSHA-1で起きた、番号を先読みして偽の証明書を作る攻撃を防ぐためである。

SECOMの報告では、発行システムはJavaの乱数生成器SHA1PRNGに、システムの起動時刻から作った値を種として与えていた。起動時刻を推定できれば番号の列を再現できる。対象は15の発行CAが2018年3月から2026年11月5日までに出した証明書で、11月30日時点で有効なものは143,179枚（TLS 141,218枚、S/MIME 1,961枚）である。

SECOMは当初、番号に127ビット分の出力が含まれ、要件は文言上満たされるとして失効しない考えだった。Mozillaは、再現できたこと自体が乱数生成器として機能していなかった証拠であり、悪用が確認されていなくても要件は適用されると回答し、SECOMは受け入れた。

```mermaid alt="経緯（日本時間）：10月31日に報告を受領、11月5日に発行システムを修正、11月23日にBugzillaで公開報告、12月11日にMozillaの判断を受け入れ失効を決定、12月12日に失効を発表、12月19日に失効"
flowchart LR
  A["10/31\n報告を受領"] --> B["11/5\n発行システムを修正"]
  B --> C["11/23\n公開報告"]
  C --> D["12/11\nMozillaの判断を受け入れ"]
  D --> E["12/12\n失効を発表"]
  E --> F["12/19（土）\n失効"]
```

## SECOM、NII、JPRSの案内

いずれも日本時間で、11月5日より前に発行された有効な証明書が対象である。

| 発行元 | 対象 | 発行日時の境目 | 期限など |
| --- | --- | --- | --- |
| SECOM | セコムパスポート for Web OV、SR3.0 | 11月5日 19:57 | 12月19日に失効。時刻は指定できない。EV、EV2.0は対象外 |
| NII（UPKI） | サーバー証明書、S/MIME証明書 | サーバー 19:57、S/MIME 22:00 | 12月19日までに失効予定。クライアント証明書は対象外 |
| JPRS | 従来版、ACME対応版 | 11月5日 23:00 | 12月19日0時までに再発行と入れ替え |

SECOMは対象のお客様に個別に案内するとしている。失効後は、ブラウザーの警告やHTTPS通信の失敗が起きうる。12月14日朝の時点で、期限の延期や変更の案内は確認できていない。

## なぜブラウザー側は、違反に厳しいのか

BRを決めるのはCA/Browser Forum（CAとブラウザー各社のルール作りの団体）で、守らせるのは各社のルートプログラムである。理由は四つ挙げられる。

一つ目は、実害の有無を問わないことである。Mozillaは、悪用が確認されていなくても要件は有効だと述べた。Bugzillaでは別の参加者が、趣旨は予測不能にすることで、抜け道があるなら要件を直すべきだと指摘した。

二つ目は、同じ要件に関する指摘が他のCAにも相次いでいることである。Mozillaは、BJCA、SSL.com、TunTrust、GDCA、TWCA、CFCAの件を挙げた。

三つ目は、失効の期限が短いことである。BRは、要件に沿わずに発行した証明書を、知ってから5日以内に失効するよう定める（4.9.1.1）。SECOMの報告でも、この期限は11月7日で、過ぎているとされる。Mozillaはこの要件に例外を認めず、遅らせる場合は理由を詳しく書く報告を求める。DigiCertは2024年、検証の不具合で8万3,267枚を失効させている。

四つ目は、繰り返しが信頼を損なうことである。ChromeとMozillaは2024年、Entrustの新規発行分への信頼を止めると決め、Chromeは違反が続き改善が確認できないことを理由に挙げた。2025年にはChunghwa TelecomとNetlockも対象になった。今回のSECOMについては、Bugzilla上に信頼停止の議論は見当たらず、Mozillaは遅延失効の報告と7日ごとの進捗更新を求める段階である。

## Xでの反応

12月13日から14日の公開投稿から、代表的なものを紹介する。事実の確認ではなく、反応である。

- 現場：@tataryさんは、UPKIの失効予定のメールが突然届き、「全ての雑用を放り出して証明書更新作業をしました」と投稿した。
- 疑問：@smbdさんは、「STSがシリアル生成してる訳じゃないよね？」と問いかけた。JPRSの案内では、JPRSの発行局のシステムを運用するのがSECOMで、そのプログラムの仕様が問題とされている。
- 整理：@higetomoさんは、「CA側のシリアル番号生成の不備に対し、業界基準とブラウザのルートストアポリシーに基づくルールが厳格に適用された結果」と説明した。
- 教訓：@wayama_ryousukeさんは、「証明書は『ある日突然、数日で全部入れ替え』があり得る前提で運用するもの」と述べた。

## 今週やること

今日は12月14日（月）である。

1. **12月14日（月）棚卸し。** Web、メール、VPN、API、ロードバランサー、機器まで見る。サーバーの証明書は、発行者と開始日時で判別できる。NIIが示すopensslコマンドを、下に載せる。
2. **12月15日（火）12:00 NIIへの相談。** UPKIの利用機関で入れ替えが特に難しいもの（大学病院、入試関連など）は、FQDN、利用者の範囲、理由、見込み時期を窓口へ連絡する。延期は保証されず、NIIは19日に失効される可能性があるとしている。
3. **12月15日〜17日 再発行と入れ替え。** 11月5日の境目より後の証明書は対象外である。ACMEは、新しい鍵ペアで強制更新する。秘密鍵を使い回す設定のままでは鍵が変わらず、再発行にならないためである（NIIはcertbot 1.20.0以上の`--force-renewal --no-reuse-key`、acme.shの`--force --always-force-new-domain-key`を例示）。JPRSのACME対応版は、ARI対応のクライアントなら自動更新される。入れ替え後は、新しい証明書が配備されたことを確かめる。
4. **12月18日（金）完了の目安。** 失効時刻が指定されず、JPRSの期限は19日0時なので、18日中の完了を勧める。
5. **12月19日（土）失効日。** 入れ替え済みの旧証明書は後日SECOMがまとめて失効するため、NIIの利用機関による申請は不要である。S/MIMEの旧証明書と秘密鍵は、過去のメールを読むため残す。

```sh
openssl s_client -connect ホスト名:443 -servername ホスト名 </dev/null 2>/dev/null \
  | openssl x509 -noout -issuer -startdate
```

申請が集中すると接続に失敗することがあるが、時間をおけば処理できるとNIIは案内している。問い合わせ先は、SECOMが0120-39-0756（24時間365日）、JPRSが03-5215-8457（平日9時〜18時）である。

【12月14日追記】NIIは12月14日、ACMEでの更新について、新しい鍵ペアで強制更新するよう案内を改めた。秘密鍵を使い回す設定のままでは、更新しても鍵が変わらず再発行にならないためで、certbot 1.20.0以上では`--force-renewal --no-reuse-key`、acme.shでは`--force --always-force-new-domain-key`を例示している。同日夕方には、支援システムから取得したTSVを読み込んで再発行が必要な証明書を一覧表示する「UPKI 証明書 再発行対象チェッカー」も公開された。

【12月15日追記】JPRSは12月14日に第2報を出し、対象の証明書は12月19日0時から順次失効が始まり、同日中にすべて失効すると説明した。販売代理店のさくらインターネットも同日夜に案内を出し、再発行の期限を12月18日とした。2月18日以降に発行したドメイン認証型はさくら側で再発行し、利用者は新しい証明書をダウンロードしてサーバーに設定する。12月中に有効期限を迎える証明書は再発行できないため、18日までに通常の更新を行う。さくらは15日、組織認証型の扱いも追記した。2月18日以降に発行したもののうち、再発行時に電話認証が要らない証明書は同様にさくら側で再発行する。電話認証が必要なものや、12月中に期限を迎えるものなどは18日までに間に合わない見込みのため、正式な証明書が出るまでの暫定措置として、ドメイン認証型の証明書を無償で提供するとしている。

## PQCとのつながり

シリアル番号の話は量子コンピューターと関係がない。ただ、「CAや証明書を短期間で差し替えられるか」は、PQC移行と同じ宿題である。ChromeやFirefoxなどは2027年3月15日にP-256のCAへの信頼を止める予定で（[Chrome](chrome-pki-2026-12-11.md)、[Mozilla](mozilla-pki-2026-12-10.md)、[Apple](apple-pki-2026-12-10.md)、[Microsoft](edge-pki-2026-12-04.md)）、証明書の最長有効期間もBRの定めで、2026年3月に200日、2027年3月に100日、2029年3月に47日へ縮む。棚卸しと自動更新は[暗号アジリティ](term-crypto-agility.md)の土台である。鍵の差し替えやすさの整理には、[パスポートの鍵の記事](passport-p256-2026-12-14.md)も参考になる。
