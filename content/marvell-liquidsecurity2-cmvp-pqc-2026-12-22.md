---
type: article
title: "MarvellのHSM、ML-KEM・ML-DSAを含むCMVP認証を公表：認証自体は11月16日付"
description: "Marvellは2026年12月22日、ハードウェアセキュリティモジュールLiquidSecurity 2がML-KEMとML-DSAを含むNIST CMVP認証を受けたと発表しました。証明書5588の初回認証日は2026年11月16日で、今回の発表はその公表です。"
timestamp: '2026-12-22'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [certification, implementation, operations, nist, signatures, key-exchange]
sources:
  - resource: "https://jp.marvell.com/company/newsroom/marvell-liquidsecruity-2-hardware-security-modules-post-quantum-cryptography.html"
    title: "Marvell「LiquidSecurity 2 Hardware Security Module Receives NIST Certification for Post-quantum Cryptography Algorithms」"
  - resource: "https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/5588"
    title: "NIST CMVP Certificate #5588（LS2 HSM Family module）"
---

Marvellは2026年12月22日、ハードウェアセキュリティモジュール（[HSM](term-hsm.md)）LiquidSecurity 2が、[ML-KEM](term-ml-kem.md)と[ML-DSA](term-ml-dsa.md)を含む形でNISTの暗号モジュール検証プログラム（CMVP）の認証を受けたと発表しました。NISTの証明書5588を確認すると、対象は「LS2 HSM Family module」で、FIPS 140-3全体レベル3、状態はActive、有効期限（sunset date）は2031年11月15日です。承認アルゴリズムの一覧にはML-DSAの鍵生成・署名生成・署名検証と、ML-KEMの鍵生成・カプセル化／復号が含まれます。ただし認証履歴の初回認証日は2026年11月16日であり、12月22日は認証が下りた日ではなく、12月2日のNSA勧告を受けた形で同社が公表した日です。

認証には条件も付いています。証明書の但し書きでは、承認モードで運用し、セキュリティポリシー第11.1節の指定どおりに設置・初期化・設定した場合に限るとされ、外部から読み込んだ鍵などの機密セキュリティパラメータの最低限の安全性は保証されません。Marvellは、既存の利用者が直ちに認証済みPQCアルゴリズムを使えるとし、将来の標準化に合わせてソフトウェアで新方式を追加できる設計だと述べていますが、実際の配備でPQC方式が既定で有効になっているか、どの経路で使われているかは発表からは分かりません。

含意は、鍵管理・署名の要であるHSMの側で、レベル3の認証範囲にML-KEMとML-DSAが入った製品が公表ベースでも確認できるようになったことです。調達や監査で「認証済みモジュールの中でPQCを使えるか」を問われる組織にとっては選択肢が増えますが、認証の有無と、実運用でPQCが有効化され相互運用できていることは別です。公表日と認証日のずれも含め、発表文の日付をそのまま出来事の日付と読まないことが、こうした認証ニュースでは特に重要です。
