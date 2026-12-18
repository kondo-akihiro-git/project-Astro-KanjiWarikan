# AIエージェント共通ルール
1. 最初に docs/HANDOFF.md(現状・日付ごとの記録・方針・次にやること)を読み、次にdocs/DEVELOPMENT.mdと関連docsを読む。既存設計を理解してから変更する。
2. `src/features/calculator/calc.ts` の計算仕様（docs/CALCULATION_SPEC.md）を勝手に変更しない。変更時は仕様・テストも更新。
3. 変更後は `npm run verify` を実行し、結果を報告する。
4. 秘密情報（APIキー・トークン）をコミット/出力しない。環境変数名のみ記録（docs/ENVIRONMENT_VARIABLES.md）。
5. 不明な情報を捏造しない（運営者名・連絡先・数値）。外部サービス規約は公式で確認。
6. 本番（mainへのpush＝自動デプロイ）への影響を考慮。入力金額を外部送信しない。
7. 実装を変えたら関連docsも更新する。
8. 作業の最後に docs/HANDOFF.md の「日付ごとの記録」と「次にやること」を更新する。
9. 点検結果・問題点・運用手順は docs/private/(非公開)に書き、公開リポジトリにはコミットしない。
10. 作業の前に `gh issue list --state open`・`gh project list` で未完了Issueとプロジェクトを確認する(projectは `gh auth refresh -s read:project` が必要)。
11. 新しい課題・気づきは必ずIssueとして起票して溜める(放置・口頭のみにしない)。コミット・PRはそのIssueに紐づける(PR本文に `Closes #番号`)。
12. GitHubのAchievements(実績バッジ)は、Issue起票・PRマージ・Co-Authored-Byつきコミットなど通常フローで取れるものを意識する。ただしバッジ目的の水増し(無意味なIssue・PRの量産、レビューなしの強行マージ)はしない。
