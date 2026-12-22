---
type: article
title: "GitLab 19.7、耐量子SSH鍵に対応：ML-DSA-44＋Ed25519のハイブリッド、全ティアで"
description: "GitLab 19.7（2026年12月17日リリース）は、ML-DSA-44とEd25519を組み合わせたハイブリッドSSH鍵「ssh-mldsa44-ed25519」に対応しました。Free／Premium／Ultimateの全ティア、GitLab.com／Self-Managed／Dedicatedの全形態が対象で、FIPSモードでは利用できません。GitLab.comのホスト鍵にも同方式が追加されています。"
timestamp: '2026-12-17'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: AIが原典をもとに作成した要約です。
tags: [ssh, signatures, implementation, migration]
sources:
  - resource: "https://docs.gitlab.com/releases/19/gitlab-19-7-released/"
    title: "GitLab 19.7リリースノート「Post-quantum SSH keys」"
  - resource: "https://docs.gitlab.com/user/ssh/"
    title: "GitLab Docs「SSH keys」"
  - resource: "https://docs.gitlab.com/user/gitlab_com/"
    title: "GitLab Docs「GitLab.com settings」（SSHホスト鍵フィンガープリント）"
---

GitLab 19.7は2026年12月17日にリリースされ、[ML-DSA](term-ml-dsa.md)-44とEd25519を組み合わせたハイブリッドSSHユーザー鍵 `ssh-mldsa44-ed25519` に対応しました。対象はFree、Premium、Ultimateの全ティアで、GitLab.com、Self-Managed、Dedicatedの全形態に提供されます。用途はSSHでのpush／pull、コミット署名、グループSSH認証局鍵（GitLab.comのPremium／Ultimate）です。鍵生成にはOpenSSH 10.6以降が必要で、サーバー側もOpenSSH 10.6以降または対応する `gitlab-sshd` が要ります。FIPSモードでは利用できません。

GitLab.comのホスト鍵にもMLDSA44_ED25519が追加され、フィンガープリントが公式ドキュメントに掲載されています。ユーザー鍵とホスト鍵の両方にハイブリッド署名が入った形です。

留保として、鍵交換 `mlkem768x25519-sha256` への対応は公式ブログで案内されているとされますが、本記事の執筆時点で公式ドキュメントでは確認できていません。署名側のハイブリッド化が先行し、鍵交換側の公式確認は残課題です。
