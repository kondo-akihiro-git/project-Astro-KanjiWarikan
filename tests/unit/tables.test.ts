import { describe, expect, it } from 'vitest';
import { bossSplit, roundingShort, TABLE_SLUGS, tableOf } from '../../src/features/column/tables';
import { getArticles, SLUGS } from '../../src/features/column';
import { isIndexed, NOINDEX_SLUGS } from '../../src/i18n';

const row = (slug: string, first: string) => tableOf(slug, 'ja')!.rows.find((r) => r[0] === first)!.join(' ');

describe('早見表', () => {
  it('記事の本文に書いた試算の数字と一致する', () => {
    expect(row('keisha-warikan', '4人')).toBe('4人 ¥4,600 (1.15倍) ¥5,400 (1.35倍)');
    expect(row('keisha-warikan', '20人')).toBe('20人 ¥4,200 (1.05倍) ¥4,300 (1.07倍)');
    expect(row('bonenkai-kaihi', '10人')).toBe('10人 ¥5,600 (+¥600) ¥6,300 (+¥1,300)');
    expect(row('bonenkai-kaihi', '5人')).toContain('¥6,300 (+¥1,300)');
    expect(bossSplit(40000, 10, 1.5)).toEqual({ boss: 5800, others: 3800 });
    expect(bossSplit(40000, 10, 2)).toEqual({ boss: 7300, others: 3700 });
    expect(bossSplit(40000, 10, 3)).toEqual({ boss: 10000, others: 3400 });
    expect(row('nomanai-hito', '2人')).toBe('2人 ¥5,400 / ¥3,700 ¥5,600 / ¥2,800');
    expect(row('nomanai-hito', '3人')).toBe('3人 ¥5,600 / ¥3,900 ¥5,900 / ¥2,900');
    expect(roundingShort(10)).toMatchObject({ rate: 49, avg: 250 });
    expect(roundingShort(5)).toMatchObject({ rate: 48, avg: 125 });
    expect(row('kaihi-takasugi', '¥3,000')).toBe('¥3,000 ¥3,300 (1.10倍) ¥3,700 (1.23倍)');
  });
  it('4言語で列の数がそろい、記事が実在する', () => {
    for (const s of [...TABLE_SLUGS, 'home']) for (const l of ['ja', 'en', 'ko', 'zh'] as const) {
      const t = tableOf(s, l)!;
      for (const r of t.rows) expect(r.length, `${s}/${l}`).toBe(t.head.length);
    }
    for (const s of TABLE_SLUGS) expect(SLUGS).toContain(s);
  });
});

describe('検索と広告の対象', () => {
  it('日本語だけが対象で、主題から離れた記事は外れる', () => {
    expect(isIndexed('ja', '/')).toBe(true);
    expect(isIndexed('ja', '/column/keisha-warikan/')).toBe(true);
    expect(isIndexed('en', '/')).toBe(false);
    for (const s of NOINDEX_SLUGS) { expect(SLUGS).toContain(s); expect(isIndexed('ja', `/column/${s}/`)).toBe(false); }
    expect(getArticles('ja').length - NOINDEX_SLUGS.length).toBeGreaterThanOrEqual(25);
  });
});
