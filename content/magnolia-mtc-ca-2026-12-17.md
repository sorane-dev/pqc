---
type: article
title: "Geomys、欧州運営の無料PQC CA「Magnolia」を発表：MTCをACMEで発行へ"
description: "Geomysは2026年12月17日、欧州で運営する無料の公開CA「Magnolia」を構築中と発表しました。Merkle Tree CertificatesをACME経由で全世界に無料発行する計画で、開発者向け実験サービスは提供開始済みです。"
timestamp: '2026-12-17'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [pki, tls, signatures, eu, operations]
sources:
  - resource: "https://blog.magnolia-ca.eu/hello/"
    title: "Magnolia公式ブログ「Magnolia, a free post-quantum CA operated in Europe」（2026年12月17日）"
---

Geomysは2026年12月17日、欧州で運営する公開認証局（CA）「Magnolia」を構築中と発表しました。[Merkle Tree Certificates](term-mtc.md)（MTC）をACME経由で全世界に発行し、別途申込みは不要、証明書は恒久的に無料とする方針です。広く使われるACMEクライアントへの組み込みが目標とされています。

ACMEクライアントやTLSスタックの開発者向け実験サービスは既に提供され、Chrome Canaryで証明書を試せるとのことです。一般提供の日付は約束せず、「月単位ではなく日・週単位で測る」としています。ウェブサイト運営者向けの提供は「近日」とされ、現時点では未開始です。

## なぜMTCなのか

発表では、[ML-DSA](term-ml-dsa.md)-44の証明書チェーンにCertificate Transparencyを加えると約13.3kBになるのに対し、同等のMTCは最小約2,300バイトで済むと説明されています。主要ブラウザがMTCをWeb PKIの耐量子移行の道筋と見ている中で、発行側の担い手が必要だというのがMagnoliaの位置づけです。

運営面では、欧州の法・運用枠組みの下、自社ハードウェアで鍵管理と方針決定を行うとし、Web PKIの地理的・組織的多様性を訴求しています。HSMはCrypto4A社のものを使い、耐量子アテステーションや、侵害されたCAでも証明書を透明性ログから隠せない仕組みへの協力を挙げています。チームには、MTC仕様の共著者であるFilippo Valsorda氏らWeb PKIの実務者が名を連ねています。

## 含意

無料CAという形は、Let's Encryptが古典暗号のWeb PKIで果たした普及の役割を、MTCでも再現しようとする試みです。ただし現時点では構築中の発表であり、ブラウザのルートプログラムへの収録や一般提供の時期は確定していません。ChromeのQuantum Resistant Root ProgramのPhase 2への申請資格があると自ら述べている段階で、実際の収録可否は今後の審査次第です。
