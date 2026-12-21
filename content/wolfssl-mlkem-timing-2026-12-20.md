---
type: article
title: "wolfSSL 5.9.6、ML-KEMのタイミング漏洩を修正：DSP拡張のないARMv7-Mが対象"
description: "wolfSSLは5.9.6で、ML-KEM暗号文圧縮がオペランド依存タイミングの命令にコンパイルされ、長寿命鍵への選択暗号文で秘密鍵情報が漏れる問題（CVE-2026-122046）を修正しました。影響はDSP拡張のないARMv7-M（Cortex-M3など）で、wolfSSL 5.8.0〜5.9.4が対象です。ML-KEMアルゴリズム自体の破綻ではありません。"
timestamp: '2026-12-20'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [implementation, operations]
sources:
  - resource: "https://www.wolfssl.com/docs/security-vulnerabilities/"
    title: "wolfSSL「Security Vulnerabilities」"
  - resource: "https://github.com/wolfSSL/wolfssl/pull/11652"
    title: "wolfSSL「Fix ML-KEM KyberStar timing leak」"
---

wolfSSL 5.9.6は、[ML-KEM](term-ml-kem.md)のKyberStarタイミング漏洩（CVE-2026-122046）を修正しました。DSP拡張のないARMv7-M、例えばCortex-M3で、ML-KEM暗号文圧縮がオペランド依存タイミングのUMULL命令にコンパイルされ、長寿命鍵への選択暗号文で秘密鍵情報が漏れる問題です。影響はwolfSSL 5.8.0〜5.9.4で、wolfSSLの評価はLow、CVEレコードのCVSS 4.0は4.1 Mediumとされています。

限定条件も明確です。Cortex-M4／M7／M33は影響を受けず、TLSの短命鍵のようなephemeral利用は実用的に悪用困難とされています。ML-KEMアルゴリズム自体の破綻ではなく、移行期の実装・サイドチャネル注意喚起として読むべき短報です。リリースノート日付は12月18日、GitHub公開は12月20日です。
