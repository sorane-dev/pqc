---
type: article
title: pqc.sorane.devのSBOMとCBOMを配信成果物に結びつける
description: PQCポータルとsoraneSitesの製品サイトで、部品表をCIから公開し、配信ファイルとの対応を署名付き来歴で検証できるようにした。公開物から手元で照合する手順と、更新時に見直す項目を紹介する。
timestamp: '2026-12-13T17:12:02+09:00'
profile: sorane-okf/0.3
digitalSourceType: trainedAlgorithmicMedia
aiDisclosureNote: 実際のCI成果物、公開ファイル、署名の検証結果をもとに、AIが執筆しました。
tags: [technical-guides, sbom, cbom, slsa, operations, inventory]
sources:
  - resource: https://pqc.sorane.dev/build-evidence/site-provenance.intoto.jsonl
    title: PQCポータルのビルド来歴
  - resource: https://sorane.dev/build-evidence/site-provenance.intoto.jsonl
    title: soraneSites製品サイトのビルド来歴
  - resource: https://cyclonedx.org/capabilities/cbom/
    title: CycloneDXのCBOM
  - resource: https://slsa.dev/spec/v1.2/build-requirements
    title: SLSA Build Trackの要件
---

## どの配信を説明する部品表か

このポータルには記事のMarkdown、soraneSitesのジェネレーター、Cloudflare Workersに渡す静的ファイルがある。利用者が取得できる配信物を起点に暗号移行を追うため、ビルドが終わった時点で配信ディレクトリを走査する仕組みをsoraneSitesに追加した。`pqc.sorane.dev` のWorkersと、`sorane.dev/sites` および `ssg.sorane.dev/sites` を配信するPagesで共用している。部品表は各ホストの `/build-evidence/` にある。

| ファイル | 何を記録するか |
| --- | --- |
| `sbom.json` | 静的ファイルのパスとSHA-256。HTMLやJavaScript、配信設定に使う `_headers` なども含む |
| `build-sbom.json` | ジェネレーターのnpmロックファイルに記録された依存関係。開発用やオプションの依存関係も含む |
| `cbom.json` | ビルドで使うSHA-256、配信JavaScriptで検出した暗号API呼び出し、公開ホストで観測したTLSの鍵交換と認証署名 |

たとえば、製品サイトで配る問い合わせフォームのJavaScriptには `crypto.randomUUID()` の呼び出しがある。この呼び出しはファイル名とともに[CBOM](term-cbom.md)に残し、実際の乱数生成はブラウザの実装に委ねている。問い合わせを受け付けるWorkerは別のデプロイで管理している。

TLSの項目は、測定日時、ホスト名、クライアントを持つ観測記録として扱う。ポータルで `X25519MLKEM768` と `X25519` を指定して接続した際は、どちらのサーバー認証署名もECDSAだった。[前回のTLS測定](portal-tls.html)と同じ条件をCBOMに残しておくと、証明書更新後にも比較できる。

[公開CBOM](build-evidence/cbom.json)から、ハイブリッド鍵交換を観測した1件を抜き出す。項目を開くとTLSのバージョン、鍵交換グループ、認証署名を確認できる。抜粋のJSONも展開できる。

```cyclonedx preview view=crypto source=full title="PQCポータルのCBOM抜粋"
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.6",
  "version": 1,
  "metadata": {"component": {"type": "application", "name": "PQC移行ポータル"}},
  "components": [{
    "type": "cryptographic-asset",
    "name": "TLS 1.3 for pqc.sorane.dev with X25519MLKEM768",
    "cryptoProperties": {"assetType": "protocol", "protocolProperties": {"type": "tls", "version": "1.3"}},
    "properties": [
      {"name": "測定日時", "value": "2026-12-13T16:42:11+09:00"},
      {"name": "クライアント", "value": "OpenSSL 3.5.10"},
      {"name": "鍵交換グループ", "value": "X25519MLKEM768"},
      {"name": "認証署名", "value": "ecdsa_secp256r1_sha256"}
    ]
  }]
}
```

## 署名を確認した成果物を配信する

ビルドジョブで三つの部品表を生成し、ハッシュ一覧の `site-manifest.json` と一緒にCI成果物として保存する。PQCポータルでは、ビルドと別のジョブで[SLSA](term-slsa.md)のattesterがCI成果物を取得し、一覧そのものを含む各ファイルをハッシュして署名付き来歴を作る。デプロイ前に、署名主体、ビルドしたワークフロー、コミット、一覧に載る各ファイルを照合する。公開後には部品表・ハッシュ一覧・来歴をHTTPSで取得し、CI成果物と比較した。

2026年12月13日の初回の検証では、PQCポータルのハッシュ一覧に99件、製品サイトには58件のファイルがあった。両サイトで公開した来歴と一覧を手元にダウンロードし、SLSA Build Level 3の検証に通ることを確認した。製品サイトは従来の生成器で一覧を署名対象にし、PQCポータルは後継のattesterでCI成果物の各ファイルを対象にしている。

## 公開中のCBOMを手元で照合する

以下は、PQCポータルの公開ファイルを [slsa-framework/verifierのslsa-verifier](https://github.com/slsa-framework/verifier/releases/tag/v0.1.2) と `jq`、`shasum` で確認する手順だ。来歴の検証が成功したら、署名対象の一覧からCBOMのSHA-256を取り出し、ダウンロードしたCBOMに照合する。

```sh
set -e
work="$(mktemp -d)"
cd "$work"
for file in site-provenance.intoto.jsonl site-manifest.json cbom.json; do
  curl -fsS "https://pqc.sorane.dev/build-evidence/$file" -o "$file"
done

builder='https://github.com/sorane-dev/pqc/.github/workflows/site.yml@refs/heads/main'
observer='https://github.com/slsa-framework/actions/.github/workflows/attest_actions.yml'
observer="$observer@319b4deaa17afa912337a6f797b78fbe611eaf0a"
slsa-verifier build site-provenance.intoto.jsonl site-manifest.json \
  --level 3 --param expected_source:github.com/sorane-dev/pqc \
  --param expected_branch:main --param "trusted_builders:[$builder]" \
  --signer "sigstore::https://token.actions.githubusercontent.com::$observer"

jq -er '.files[] | select(.path == "build-evidence/cbom.json") |
  .sha256 + "  cbom.json"' site-manifest.json | shasum -a 256 -c
```

証拠を集める間にサイトが更新されることもある。署名された一覧と取得したファイルが一致しないときは、一組まとめて取得し直すと、新旧の混在を切り分けられる。

照合結果から運用記録を作るときは、手元の検証器の出力とCBOMの該当項目を次のプロンプトに添える。

```prompt title="CBOMの照合と再測定の記録をまとめる"
次の出力をもとに、配信時の確認記録を作ってください。
1. SLSAの検証結果と確認できたビルド元
2. CBOMのSHA-256照合結果
3. CBOMのTLS観測日時、鍵交換グループ、認証署名
4. 今回の測定で前回から変わった点と、次に確認する項目

コマンドの出力を根拠にし、出力が不足している項目は「未確認」としてください。
署名の検証結果とTLS接続の測定結果を別の欄に記録してください。

[slsa-verifierとshasumの出力、CBOMの該当行、今回のTLS測定結果を貼り付ける]
```

## 次に見直す項目

署名付き来歴はリリースごとに更新される。TLSの記録は、証明書を更新したときやCloudflareのTLS設定を変えたときに実測し直す。鍵交換グループと認証署名をそれぞれ記録し、前回との差分をCBOMと記事で追えるようにする。製品サイトでは、現在の来歴と配信物を維持しながら、次の更新でPQCポータルと同じ後継のattesterを使えるか検証する。
