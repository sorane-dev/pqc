---
type: article
title: "米政府、優先移行対象を名指し　P-256とEd25519は今すぐ非推奨、2027年末で不許可へ"
description: "米国のODNI、ONCD、NSA、CISA、NISTは12月30日、12月2日の共同声明のフォローアップを公表し、PQC移行を優先すべき方式を初めて具体的に名指しした。DSA、非推奨のDiffie-Hellman群、ペアリングベース暗号は「最も脆弱」として直ちに緩和を求め、P-384とP-521を除く素体楕円曲線暗号（P-256、Ed25519など）も加速移行の対象とした。あわせてNISTは移行スケジュールを前倒しし、384ビット未満の楕円曲線を今すぐ非推奨、2027年12月31日後は不許可とした。"
timestamp: '2026-12-30'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [policy, standards, migration, us, nist, ai]
sources:
  - resource: "https://www.nist.gov/news-events/news/2026/12/usg-follow-joint-statement-post-quantum-cryptography"
    title: "USG Follow-Up Joint Statement on Post Quantum Cryptography（NIST）"
  - resource: "https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition"
    title: "Cryptographic Algorithm Transition Timelines（NIST CSRC）"
  - resource: "https://csrc.nist.gov/projects/crypto-transitions/timelines"
    title: "Cryptographic Algorithm Transitions（NIST CSRC、移行表）"
---

## 名指しされた4分類　うち3分類は「直ちに緩和」

米国の国家情報長官室（ODNI）、国家サイバー長官室（ONCD）、国家安全保障局（NSA）、サイバーセキュリティ・インフラセキュリティ庁（CISA）、国立標準技術研究所（NIST）は12月30日、12月2日の共同声明のフォローアップを公表しました。米国のフロンティアSIラボの数学的発見が一部の従来公開鍵暗号にリスクをもたらすという評価自体は変わっていないとしたうえで、民間部門向けに、優先してPQCへ移行すべき方式を具体的に示したのが今回の追加です。

加速移行の対象は、DSA、非推奨のDiffie-Hellman群（IKEグループ22、23、24など）、楕円曲線ペアリングベース暗号、そしてP-384とP-521を除く素体楕円曲線に基づく暗号（ECDH P-256、ECDSA P-256、Ed25519など）の4分類です。このうちDSA、非推奨Diffie-Hellman群、ペアリングベース暗号は「最も脆弱」とされ、承認済み暗号への設定変更・更新、攻撃経路を断つ補償統制、保護層の追加などにより、完全な更新を待たず直ちに緩和するよう求めています。楕円曲線暗号についてはNSAの勧告とNIST、CISAのガイダンスに沿って速やかに移行すること、暫定措置が必要な場合はNISTの改訂版ガイドラインで承認が残る方式へ移ること、国家安全保障システムはCNSA 2.0（実装できるまではCNSA 1.0）へ移ることが示されました。優先順位は、方式のもろさとシステム価値に加え、長期機密データの漏えいリスク、信頼基盤・認証を支える鍵、インターネット露出の有無、移行所要時間で判断するよう求めています。

発見の内容そのものは今回も公表されていません。変わったのは、対象が「一部の従来暗号」から方式名の列挙になった点です。RSAは今回の名指しには入っていません。

## NISTの移行表も前倒し　IR 8547の指針を置き換える

NISTは同じ日に暗号アルゴリズム移行スケジュールを改訂し、方式ごとの状態と変更日を示す新しいページを公開しました。P-256やEd25519を含む384ビット未満の楕円曲線暗号は今すぐ非推奨となり、2027年12月31日後は、既に保護された情報の署名検証と鍵再計算を除いて不許可となります。有限体Diffie-Hellmanと、FIPS 186型パラメータのMQVは既に不許可です。RSAやP-384以上の楕円曲線暗号など、その他の量子脆弱な公開鍵方式は2028年12月31日後に非推奨となり、量子脆弱な公開鍵方式は2032年12月31日後に原則不許可とする計画です。P-384とP-521は2028年まで承認が残ります。

この移行表の状態と日付は、SP 800-131AとNIST IR 8547の移行指針を置き換えるものと明記されています。NISTは、最近の研究を評価したうえで自らのPQC標準（ML-KEM、ML-DSA、SLH-DSA）の安全性には自信を維持しているとも述べています。移行計画を持つ組織にとっては、古典方式の中で「残してよい側」の線引きが、P-384以上という形で公式に引かれたことになります。
