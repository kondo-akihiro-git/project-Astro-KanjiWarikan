# 開発ガイド

## 動かし方(macOS/Ubuntu 共通、Node 22.23.4 以上。`.nvmrc` 参照)
```bash
npm install
npm run dev        # 開発サーバ(画面の確認)
npm run preview    # ビルド結果+API+ローカルDBで確認(http://localhost:4321)
npm run verify     # lint・型・単体テスト・ビルド・E2E
```
スタック: Astro 7 + TypeScript / Cloudflare Pages Functions + D1 / Vitest / Playwright / GitHub Actions。

## ブランチ運用
Issue(未完了Issueを先に確認・新課題は起票。Achievementsの水増しはしない) → feature ブランチ → PR(`Closes #番号`) → CI(verify)成功 → main へマージで本番に自動デプロイ。

CIの分数節約: 文書だけの変更ではCIが走らない。push前にローカルで `npm run verify` を通し、1PRにつきpushは原則1回。

## 資料
- 引き継ぎ(現状・日付ごとの記録・方針・次にやること): [HANDOFF.md](HANDOFF.md) ← AI エージェントは最初に読む
- 作業ルール: [../AGENTS.md](../AGENTS.md)
- 構成・API・DB: [ARCHITECTURE.md](ARCHITECTURE.md) / 計算仕様: [CALCULATION_SPEC.md](CALCULATION_SPEC.md)
- 記事の書き方: [CONTENT_GUIDE.md](CONTENT_GUIDE.md) / SEO: [SEO.md](SEO.md) / テスト: [TESTING.md](TESTING.md)
- 競合分析と方針: [analysis/COMPETITOR_ANALYSIS_2026-12-09.md](analysis/COMPETITOR_ANALYSIS_2026-12-09.md)
- 環境変数(名前のみ): [ENVIRONMENT_VARIABLES.md](ENVIRONMENT_VARIABLES.md) / 技術判断: [DECISIONS.md](DECISIONS.md)
- README の画面画像は `docs/images/`。画面を変えたら、`npm run preview` を起動した状態で `npm run shots` を実行して撮り直す(撮影用の仮アカウントは自動で削除)
