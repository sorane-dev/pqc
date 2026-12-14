---
type: article
title: "AD CSの複合ML-DSA証明書は「Phase 2」待ち：標準とAPIがあっても発行できない理由"
description: "Windowsの暗号APIには複合ML-DSAが入っていて、IETFのRFC 10073も2026年11月に発行されました。それでもActive Directory Certificate Services（AD CS）では、複合証明書を発行する対応手順がまだありません。Microsoftは12月13日の記事で、その切り分けと、待つ間にできる純粋ML-DSAのパイロット手順を示しました。"
timestamp: '2026-12-14'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: ["技術解説", pki, migration]
sources:
  - resource: https://techcommunity.microsoft.com/blog/itopstalkblog/ad-cs-composite-post-quantum-certificates/4581737
    title: "Microsoft Tech Community「AD CS: Composite post-quantum certificates」（2026年12月13日）"
  - resource: https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619
    title: "Microsoft Security Blog「Preparing for a Post-Quantum Future with TLS in Windows」（2026年11月17日）"
  - resource: https://www.rfc-editor.org/info/rfc10073/
    title: "IETF RFC 10073（X.509複合署名）"
---

## 何ができて、何ができないか

AD CSは2026年5月の更新（KB5087539）以降、Windows Server 2025で[ML-DSA](term-ml-dsa.md)単体の証明書を発行できます。ルートCA、発行CA、コード署名、TLS、OCSP応答署名までが対象です。ただし既存CAのその場移行はできず、新規にML-DSA CAを立てる必要があります。

できないのは[複合署名](term-composite-ml-dsa.md)です。複合証明書は、発行者CAが古典署名（ECDSAなど）とML-DSA署名の両方で1枚の証明書に署名し、検証側が両方を確認する形式です。どちらか一方でも失敗すれば無効になります。古典方式が破られてもML-DSA側が残り、逆も成り立つ、という移行期の保険です。

ここで混同しやすいのが3つあります。RSAのCAがML-DSA公開鍵入りの証明書に署名するのは、発行者署名がRSAだけの「混合チェーン」で複合ではありません。証明書を2枚発行するのも複合ではありません。TLSの[ハイブリッド鍵交換](term-hybrid-key-exchange.md)は共有秘密の確立であって、証明書の署名とは別物です。

## なぜ発行できないか

理由は標準や暗号演算の不足ではありません。複合ML-DSAのX.509仕様はRFC 10073として2026年11月に発行され、テストベクトルまで付いています。Windowsの暗号APIにも複合アルゴリズムは入っています。

足りないのはCA製品としての対応です。CAには鍵生成、証明書要求の処理、発行、更新、失効までの一連の手順が要ります。Microsoftの11月の更新でも複合証明書は将来作業とされ、証明書テンプレートにRFCのOIDを書き込んでも発行機能は追加されません。Microsoft LearnのAD CS向けPQC概要でも、ML-DSA単体がPhase 1、ML-KEMと複合ML-DSA・複合ML-KEMはPhase 2（計画）とされています。

## 待っていれば対応されるか

方向としては、はい。Microsoftは計画を公表し続けています。2026年6月の公式ブログはML-KEMと複合対応を「2026年後半」とし、11月17日のWindows TLS記事でも「ADCSは複合PQ証明書を追加し、古典と耐量子の信頼を並行運用できるようにする」と書いています。標準がRFC化したことで、相互運用の前提も揃いました。

ただし時期は未公表です。「2026年後半」という当初の計画に対して、12月13日時点でも対応手順は出ていません。計画は約束ではないので、移行計画の期限をPhase 2の出荷に依存させるのは危険です。特に、ソフトウェアリリース方針が「古典と耐量子の両署名」を要求している組織では、純粋ML-DSA証明書ではその方針を満たせません。

## 待つ間にできること

Microsoftの記事が示すのは、隔離したテストフォレストでの純粋ML-DSAパイロットです。ルートCAにML-DSA-87、発行CAにML-DSA-65、発行者（パブリッシャー）にML-DSA-44という具合にパラメーターセットを変えると、どの鍵がどの証明書に署名したか一目で分かります。登録、チェーン検証、失効確認、実際の署名ツールでの検証までを通すことが目的で、複合証明書の代替ではありません。

あわせて、RFC 10073付録Eのテストベクトル証明書を`certutil -dump`で表示し、複合OID（`1.3.6.1.5.5.7.6.46`）の見え方を確認できます。ただし表示できることと、アプリケーションが検証できることは別です。検証側の試験では、古典側かML-DSA側のどちらかを壊した署名を拒否できるかまで確認する必要があります。テストベクトルの秘密鍵は公開されているので、信頼ルートとして取り込んではいけません。

判断基準は単純です。使っているWindows Serverビルドについて、AD CSのリリースが「Composite ML-DSA」を名指しし、CA構成と登録手順を文書化した時点で初めて「対応」とみなすこと。新しいAPI、RFC、純粋ML-DSAパイロットの成功は、その条件を満たしません。
