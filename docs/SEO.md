# SEO(2026-12-09 更新)
- 各ページ: title / description / canonical / OGP(記事は public/og/<slug>.png)/ hreflang(ja・en・ko・zh・x-default)
- 2026-12-23 から、検索の対象は日本語だけ(`INDEX_LANGS`)。2026-12-28 に記事を整理し、対象は35ページ。やめたページの転送は `public/_redirects`。ほかは noindex、hreflang なし
- JSON-LD: トップ=WebApplication、記事=Article・BreadcrumbList・FAQPage、faq=FAQPage
- sitemap.xml(検索の対象ページだけ)と robots.txt。admin は noindex
- 記事は21本×4言語。題名に検索語(割り勘・飲み会代・幹事 など)を入れ、記事同士と計算ツールへ内部リンク
- 順位は保証されない。検索量の推測値は書かない。Search Console の登録依頼は1日数件(docs/HANDOFF.md)
