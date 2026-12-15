---
type: article
title: "P-256 CAの信頼停止で変わるもの、変わらないもの"
description: "2027年3月15日などに予定されるP-256の認証局鍵の信頼停止について、証明書チェーンのどこが対象で、サイト自身の鍵や過去の通信はどう扱われるのかを、はじめて読む人向けに整理する。"
timestamp: '2026-12-15'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: ブラウザ各社、Apple、Microsoft、Cloudflareの公開資料と報道をもとに、AIが執筆しました。
tags: [technical-guides, pki, tls, fundamentals, migration]
sources:
  - resource: "https://groups.google.com/a/ccadb.org/g/public/c/E4M_IG6VT_o"
    title: "Chrome Root Program「Chrome will soon block certificate chains that include P-256 CA keys」（2026年12月3日）"
  - resource: "https://blog.google/security/keeping-https-connections-safe-in-chrome/"
    title: "Chrome Security Team「Keeping HTTPS Connections Safe in Chrome」（2026年12月3日、12月11日更新）"
  - resource: "https://groups.google.com/a/mozilla.org/g/dev-security-policy/c/Hz2eddjL68c"
    title: "Mozilla dev-security-policy「Mozilla's PQ Transition and Intent to Distrust P-256 CA Certificates for TLS in Firefox on March 15, 2027」（2026年12月10日）"
  - resource: "https://github.com/apple/apple-root-program/blob/main/policy.md"
    title: "Apple Root Program Policy Version 2.1（2026年12月10日発効）"
  - resource: "https://github.com/TrustedRootProgram/Program-Requirements/blob/main/Announcements.md"
    title: "Microsoft Trusted Root Certificate Program「Microsoft to Remove Trust in ECDSA P-256 Root Certificates」（2026年12月4日）"
  - resource: "https://blogs.windows.com/msedgedev/2026/12/04/post-quantum-certificate-changes-coming-to-microsoft-edge/"
    title: "Microsoft Edgeチーム「Post-quantum certificate changes coming to Microsoft Edge」（2026年12月4日）"
  - resource: "https://blog.cloudflare.com/pq-your-domain/"
    title: "Cloudflare「Ahead of the deadline: How Cloudflare is upgrading your domain's cryptography」（2026年12月11日）"
  - resource: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/"
    title: "NSA「NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems」（2026年12月2日）"
  - resource: "https://postquantum.com/security-pqc/cloudflare-p256-windows-certificate-deadlines/"
    title: "Marin Ivezic「Cloudflare Will Reissue Managed Certificates by January 15, 2027, Ahead of the Windows Change to P-256 Roots on February 23」（PostQuantum.com、2026年12月12日）"
---

2026年12月、Chrome、Firefox、Edge、Apple、Microsoftが相次いで、Webサイトの証明書の「つながり」の中にあるP-256という楕円曲線の鍵について、信頼をやめる予定日を発表した。ニュースを見た人の中には、「自分のサイトのP-256の鍵も使えなくなるのでは」「過去の通信まで読まれるのでは」と受け取った人もいるかもしれない。この記事では、この変更で何が変わり、何が変わらないのかを、はじめて読む人向けに整理する。

## 何が起きて、なぜ今なのか

きっかけは2026年12月2日である。この日、米国の[NSA（国家安全保障局）](nsa-2026-12-02.md)は、国家安全保障システムを運用する組織やベンダーに、耐量子暗号（PQC）への移行を直ちに加速するよう求めた。声明では、最先端のAI企業が、現在使われている一部の暗号方式の安全性に影響する発見を、米国政府に責任ある形で開示したと説明している。ただし、どの方式にどう影響するのかは公表されていない。P-256が実際に破られたという公開の実証も、いまのところ出ていない。

その後、ブラウザやOSを提供する各社が、公開Webの証明書で広く使われているP-256の「認証局の鍵」から、より長い鍵へ切り替える予定を示した。Chromeの集計では、Chromeが信頼するTLS証明書のうち、有効期限内のものの約25%が、P-256の認証局から発行されている。

## 証明書チェーンのどこが対象か

HTTPSでサイトに接続すると、サーバーは証明書をいくつかまとめて送ってくる。サイト自身の証明書（リーフ証明書）には、そのサイトを発行した中間CAの署名が付いている。中間CAの証明書には、さらにルートCAの署名が付いている。ブラウザやOSは、あらかじめ持っているルートCAの一覧を出発点に、この署名のつながり（証明書チェーン）をたどって、接続先が本物かを確かめる。

今回の変更が見ているのは、このうち**中間CAとルートCAの鍵**である。Chromeの発表は、チェーンの中のどれかのCA証明書がECDSA P-256の鍵を持っていれば、そのチェーンを拒否するとしている。一方で、加入者の鍵、つまりサイト自身の証明書の鍵は現時点では対象外であり、リーフ証明書がP-256の鍵を持っていても、チェーンの中のCA証明書がP-256を使っていなければ引き続き使える、と明記している。Mozillaも、リーフ証明書がP-256鍵を持つ場合は対象外だとしている。

```mermaid alt="証明書チェーンと今回の対象：ルートCA（P-256なら対象）→ 中間CA（P-256なら対象）→ サイトの証明書・リーフ（P-256のままでも対象外）→ サイトのサーバー"
flowchart LR
  R["ルートCA<br/>P-256なら対象"] -->|"署名"| I["中間CA<br/>P-256なら対象"]
  I -->|"署名"| L["サイトの証明書（リーフ）<br/>P-256のままでも対象外"]
  L --> S["サイトのサーバー"]
```

なお、Chromeは今回の変更の対象を、Chrome Root Storeに含まれるルートにつながる公開PKIに限っている。組織が端末に自分で信頼させたプライベートPKIは、今回の対象から外れている。

## いつ、何が変わるのか

各社の予定日は次のとおりである。

| 日付（2027年） | 誰が | 予定されていること |
| --- | --- | --- |
| 1月15日 | [Apple](apple-pki-2026-12-10.md) | ルートプログラムのCAが、P-256のCA鍵で加入者証明書や事前証明書に署名することを禁止 |
| 1月15日 | Cloudflare | 訪問者との接続で管理している証明書を、P-384のCAチェーンとP-384のサイト鍵で再発行 |
| 2月23日 | [Windows](edge-pki-2026-12-04.md) | ECDSA P-256のルート証明書の信頼を削除 |
| 3月15日 | [Chrome](chrome-pki-2026-12-11.md)、[Edge・WebView2](edge-pki-2026-12-04.md)、[Firefox](mozilla-pki-2026-12-10.md) | P-256のCA鍵を含む公開TLSチェーンの信頼を停止 |
| 3月15日 | [Apple](apple-pki-2026-12-10.md) | プログラムに含まれるP-256鍵のCA証明書を、すべての信頼用途でブロック |

日付はいくつかに分かれているが、向きは同じである。Appleの1月15日はCAに向けた発行の禁止で、利用者側の端末で信頼が止まるのは3月15日である。Windowsの2月23日は、ブラウザより少し早い。Cloudflareは、管理している証明書について、ブラウザが求めていないサイト自身の鍵のP-384化まで行い、期限の2か月前に終えるとしている。

## 変わるもの、変わらないもの

**変わるのは、P-256のCAにつながるサイトの扱いである。** 期限の後もそうしたチェーンを配信していると、ChromeやEdgeでは全画面の警告が表示される。多くのサイトでは、証明書の自動更新のときにCAが発行元を切り替えるので、運用者が何もしなくても移行が済むと考えられる。一方、有効期間が長い証明書や、手作業で入れている証明書は、期限を越えて残る可能性がある。

**変わらないのは、サイト自身のP-256鍵の扱いである。** ただし各社は、サイトの鍵もP-256から移すことを「強く推奨」しており、MozillaはCAに対して、P-384やRSA-3072のような、より強度の高いアルゴリズムへ加入者を導くよう求めている。つまり、今すぐ必須ではないが、いずれ見直す対象になりうる、という位置づけである。Chromeも、今後は予告より短い期間で、加入者証明書を含めて対象を広げる可能性があると書いている。

## 署名と鍵交換は別の仕事

「証明書が危ないなら、これまでの通信も読まれるのでは」と思うかもしれない。ここは、HTTPSの中で署名と鍵交換が別の仕事をしていることを押さえると分かりやすい。

- **署名（証明書）**は、接続先が本当にそのサイトかを確かめるために使う。もし将来、CAの署名を偽造できるようになれば、攻撃者は偽のサイトを本物らしく見せ、そこから先の通信をのぞき見たり書き換えたりできる。問題になるのは、なりすましである。
- **鍵交換**は、ブラウザとサーバーが通信を暗号化する共通の鍵を作る仕組みである。いまのTLSでは、接続ごとに一時的な鍵を作る方式（ECDHEなど）が広く使われ、さらにX25519とML-KEMを組み合わせた耐量子ハイブリッド鍵交換も広がっている。過去に記録された通信の中身を守るのは、こちらの仕事である。

したがって、今回の変更は「認証」の側の話であり、記録された過去の通信を後から読む話とは分けて考える必要がある。過去の通信の保護については、鍵交換を耐量子方式へ移すことが論点になる。

## 切り替えのときに気をつけたいこと

多くの利用者にとっては、切り替えは気づかないうちに進む。ただ、環境によっては確認しておいた方がよい点がある。

- **証明書の固定（ピンニング）**：スマートフォンアプリなどの中には、特定の中間CAの鍵をあらかじめ覚え込ませ、それ以外を受け付けないようにしているものがある。中間CAが入れ替わると、サイト側を直した後に、かえってアプリが接続できなくなることがある。
- **古いクライアント**：ブラウザ以外の古い機器やソフトウェアは、新しいチェーンをうまく扱えない場合がある。対応している一番古い版で試しておくと安心である。
- **信頼の置き場所の違い**：Chrome、Firefox、Appleはそれぞれ独自のルート一覧を持つが、Windows上のアプリの中には、Windowsのルート一覧を使うものがある。Windowsの変更日は2月23日でブラウザより早いため、同じサイトでも、ブラウザでは開けるのにアプリでは開けない、という時期が生じうる。

## P-384はつなぎの選択

切り替え先として勧められているP-384は、P-256と同じ楕円曲線暗号の仲間で、鍵が長い分だけ従来型の攻撃に対する余裕が大きい。しかし、CloudflareやChromeが明言しているとおり、P-384も耐量子の方式ではない。十分に強力な量子計算機ができれば、P-256もP-384も影響を受ける。今回の切り替えは、耐量子の認証が使えるようになるまでの、従来方式の中でのつなぎと位置づけられている。

その耐量子の認証として、各社はMerkle Tree Certificates（MTC）を挙げている。Cloudflareは公開Web向けのMTCの発行準備を2027年第1四半期に予定し、Mozillaも同じ時期にFirefoxでMTCに対応する目標を示している。ChromeやEdgeも、2027年初めの対応を目指している。P-384への切り替えは一度で終わりではなく、その先にもう一段の移行が控えている、と考えておくとよい。

関連記事：[パスポートの中のP-256はどこにあるのか](passport-p256-2026-12-14.md)
