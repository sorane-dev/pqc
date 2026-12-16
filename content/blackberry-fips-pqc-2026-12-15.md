---
type: article
title: "「PQC対応」の主張と検証の境目：BlackBerryの業務アプリ暗号がPQC入りでFIPS 140-3認証"
description: "BlackBerryの業務アプリに組み込まれた暗号モジュールが、ML-KEM・ML-DSA・SLH-DSAを含む形でFIPS 140-3認証を取得しました。証明書とセキュリティポリシーで、PQC方式が承認アルゴリズムに入っていることまで確認できます。"
timestamp: '2026-12-15'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [pki, operations, migration]
sources:
  - resource: "https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/5609"
    title: "NIST CMVP「証明書5609 Security Builder FIPS Module」"
  - resource: "https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp5609.pdf"
    title: "Security Builder FIPS Module セキュリティポリシー（2026年11月）"
  - resource: "https://www.blackberry.com/en/secure-communications/insights/blog/post-quantum-readiness-5-questions-for-vendors"
    title: "BlackBerry公式ブログ「Post-Quantum Readiness: 5 Questions to Ask Your Vendors」"
---

## 認証の中身は証明書で確認できる

BlackBerryは2026年12月15日、同社の統合エンドポイント管理（UEM）の業務アプリ（メール、カレンダー、メッセージング、文書、ブラウジング）に組み込まれた暗号モジュール「Security Builder FIPS Module」が、FIPS 140-3認証を取得したと発表しました。認証はNISTとカナダ・サイバーセキュリティセンターが共同運営する暗号モジュール検証プログラム（CMVP）によるもので、証明書番号は5609、発行日は12月8日です。

この発表で重要なのは、主張を証明書側で裏取りできる点です。NISTの証明書ページには、モジュールがソフトウェア形態・全体レベル1・状態Active（有効期限は2031年12月7日）と記録され、承認アルゴリズムの一覧に[ML-KEM](term-ml-kem.md)（鍵生成とカプセル化・脱カプセル化）、[ML-DSA](term-ml-dsa.md)（鍵生成・署名生成・署名検証）、[SLH-DSA](term-slh-dsa.md)（同）が並んでいます。つまりPQC方式は「搭載しているが認証の範囲外」ではなく、承認モードで使える方式として認証に含まれています。ただし証明書の但し書き通り、保証は承認モードで運用した場合のもので、外部から読み込んだ鍵などの最小安全性は保証されません。

セキュリティポリシー（2026年11月版）を見ると、算法単体の検証も済んでいます。ML-KEM（512・768・1024）、ML-DSA（44・65・87）、SLH-DSA（SHAKE-256f・256s）のいずれも、暗号アルゴリズム検証プログラム（CAVP）の証明書A6987に紐付いています。モジュールはiOS、Android、macOS、Linux、QNX、Windows向けに提供されるC言語用ツールキットで、BlackBerryによれば出荷済みのUEM配備に既に含まれています。データ保護はAES-256で、TLS 1.3のハイブリッド耐量子鍵交換にも対応するとしています。

## 調達側の物差しとしての意味

背景には、2026年12月2日に米NSAが国家安全保障システムの所有者・運用者・ベンダーへ出した勧告があります。PQC移行の加速に加え、独立に検証された暗号を持つ製品を優先するよう求めたもので、BlackBerryの発表はその1週間後に出ました。同社は他の政府認証製品にも同じ検証経路でPQCを持ち込むとしています。

「PQC対応」をうたう製品は増えていますが、その中身は、方式を実装しただけなのか、算法検証を通ったのか、認証モジュールの承認モードに入っているのかで大きく違います。政府調達では、認証モジュールの使用が要件になる場面が多く、今回のように証明書番号と承認アルゴリズム一覧で確認できることが、主張と検証済み実装を分ける物差しになります。日本の調達でも、ベンダーへ「どの証明書の、どの承認モードで、どのパラメータセットが使えるのか」を聞く形にすれば、対応状況を比較可能な形で引き出せます。

未確認なのは、実際のUEM配備でPQC方式が既定で有効になっているか、どの通信経路で使われているかです。認証は「使える」ことの保証であって、「使われている」ことの保証ではありません。
