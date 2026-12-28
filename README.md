# 幹事ワリカン(Kanji Warikan)

## アプリ概要

飲み会・BBQ・イベントの**幹事向けの割り勘計算**Webアプリです。  
費用の合計・人数・幹事の人数を入れ、幹事の割引(半額・7割引・無料など)と、費用より多く集める分(利益)を選びます。  
すると、必要なお金を集められる「いちばん安い金額」を、参加者と幹事それぞれ1人分で計算します。参加者は切り上げ、幹事は切り下げなので、集まる額が費用を下回ることはありません。  
金額のきざみは100円・500円・1,000円などから選べます(初期値は100円。円以外の通貨では通貨ごとの初期値)。  
登録なし・無料で使えます。無料登録すると、計算結果を記録して集計できます。

公開URL: https://kanji-warikan.pages.dev

</br>

主な機能
- 幹事の割引(半額・7割引など)と利益を入れた割り勘計算
- お釣りが出にくい金額のきざみ(100円単位など)で自動で切り上げ
- 参加者に送る連絡用の文章をコピー(LINE などに貼れる)
- 計算結果の記録・「集金した」チェック・月ごとの利益などの集計(無料登録)
- 幹事に役立つ解説記事(日本語・英語・韓国語・中国語、各25本。図・計算例・出典つき)とよくある質問
- 20言語(日本語・English・한국어・简体中文ほか)と、円以外の通貨にも対応

---

## 主な画面

- `計算画面` : 金額・人数・幹事の割引を入れて計算(結果は下に表示)

<kbd><img width="400" alt="計算画面" src="docs/images/calc-input.png" /></kbd>
</br></br>

- `マイページ` : 記録した飲み会の一覧。実際に集金したものにチェック

<kbd><img width="400" alt="記録した飲み会" src="docs/images/mypage-list.png" /></kbd>
</br></br>

- `マイページ(集計)` : チェックした記録だけで、利益の合計・月ごとの利益・利益率を表示

<kbd><img width="400" alt="集計" src="docs/images/mypage-analysis.png" /></kbd>
</br></br>

- `解説記事一覧` : 割り勘・飲み会代・お店の会計などの記事

<kbd><img width="830" alt="解説記事一覧" src="docs/images/column-list.png" /></kbd>
</br></br>

- `解説記事` : 計算例の図と、知っておきたい豆知識・よくある質問

<kbd><img width="830" alt="解説記事" src="docs/images/column-article.png" /></kbd>
</br></br>

- `英語版` : 20言語で同じ機能を使えます

<kbd><img width="830" alt="英語版" src="docs/images/lang-en.png" /></kbd>
</br></br>

---

## 使用技術
Astro 7 / TypeScript / Cloudflare Pages・Pages Functions・D1 / Vitest / Playwright / GitHub Actions

## 開発者向け
動かし方・資料の一覧は [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) を見てください。
