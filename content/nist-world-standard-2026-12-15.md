---
type: article
title: "NIST標準は世界標準か：中国の「不受理条項」、韓国の並行採用、欧州の留保"
description: "ML-KEM・ML-DSA・SLH-DSAがFIPS化され、PQCの基盤層は揃ったように見えます。しかし各国の距離感は一様ではありません。中国は国際標準化済み方式を受け付けない公募を進め、韓国は国産方式との並行採用、欧州は代替方式を残してハイブリッド化を要求しています。"
timestamp: '2026-12-15'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: ["技術解説", standards, policy]
sources:
  - resource: "https://datatracker.ietf.org/meeting/125/materials/slides-125-saag-introduction-to-the-next-generation-commercial-cryptographic-algorithms-program-01"
    title: "ICCS「次世代商用暗号アルゴリズムプログラム紹介」（IETF 125 SAAG、2026年3月）"
  - resource: "https://www.kpqc.or.kr/competition_02.html"
    title: "KpqC研究団「最終選定結果」（2025年1月16日）"
  - resource: "https://www.iso.org/standard/86890.html"
    title: "ISO/IEC 18033-2/Amd 2:2026"
  - resource: "https://www.cryptrec.go.jp/report/cryptrec-mt-1511-2026.pdf"
    title: "CRYPTREC「電子政府推奨暗号リストへのPQC掲載」（2026年3月）"
---

## 中国：制度上、NISTと異なる体系になる

中国はNGCC（新一代商用密码算法征集）という次世代商用暗号の世界公募を2025年2月に開始し、2026年9月20日に第1ラウンド候補として公開鍵84件、ハッシュ35件を公表しました。評価完了は2027年6月予定です。

決定的なのは提出要件で、「国際組織・国家で標準化中／完了したアルゴリズムとその軽微な変種は受け付けない」と報じられています。[ML-KEM](term-ml-kem.md)や[ML-DSA](term-ml-dsa.md)は名称変更でも候補になれず、結果は制度上NISTと異なる体系になります。候補にはAigis系（Dilithium型の改良）や、非構造化LWEでFrodoKEMに近い保守路線のScloud+が含まれます。王小云氏は2026年3月に「国家PQC標準は今後3年程度、代数格子に基づく国際標準には一定の安全性低下がある」と発言しています。SM2/SM3/SM4以来の自国商用暗号体系の次世代化という連続性が見えます。

## ロシア：候補はあるが停滞、欠陥公表も

ロシアはTC 26配下で候補4方式（署名Shipovnik、Hypericum、KEM Kodieum、Zemlyanika）を検討していますが、PQCのGOST標準は未制定で移行期限も未公表です。2026年9月にはShipovnikの署名偽造欠陥がFireblocksから公表されました。閉じた選定プロセスの検証不足という教訓でもあります。規制対象システムではGOSTとFSB認証が前提で、NIST方式を使う経路が制度的に開かれていません。

## 韓国：国産コンペ完了、並行採用へ

韓国はKpqCコンペで2025年1月に4方式（署名AIMer・HAETAE、KEM NTRU+・SMAUG-T）を選定しました。ただしNIST方式の置き換えではなく並行採用が方向性で、検証対象候補にはML-KEM等とKpqC 4方式が並ぶと報じられています。国産方式で産業・研究政策を進めつつ、相互運用性は確保する折衷です。

## 欧州：採用するが留保を付ける

欧州は不信ではなく成熟度への留保です。ドイツBSIはML-KEM等を採用しつつ、構造なしLWEのFrodoKEMを保守的代替として維持しています。フランスANSSIはPQC単独では成熟不足としてハイブリッド化を強く推奨し、NIST標準でなくても評価次第で承認しうるという独自評価権を保持しています。

国際標準もNIST一色ではありません。ISO/IEC 18033-2/Amd 2:2026では、PQC鍵カプセル化としてML-KEMと並んでFrodoKEM・Classic McElieceが規定されました。NISTが標準化しなかった2方式も国際標準化され、欧州の推奨と整合しています。

## 日本：主権の置き場所は評価

日本には国産コンペも国産方式の政府推奨もありません。[CRYPTREC](term-cryptrec.md)が2026年3月にPQCリストを新設し、掲載はML-KEMのみで、ML-DSA・[SLH-DSA](term-slh-dsa.md)は評価終了次第の掲載予定です。方式はNIST、評価は自前。主権の置き場所が選定でなく評価にある形です。

つまり「基盤層は完了」という見立てには留保が要ります。アルゴリズムの選択肢は国ごとに分岐し、相互運用性が問われる場面では、どの方式の組合せを実装するかが今後の論点になります。
