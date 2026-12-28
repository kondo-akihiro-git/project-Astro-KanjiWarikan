import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { bossSplit, KIZAMI, leftover, roundingShort, TABLE_SLUGS, tableOf } from '../../src/features/column/tables';
import { SLUGS } from '../../src/features/column';
import { calculate } from '../../src/features/calculator/calc';
import { COLUMN_LANGS, isIndexed, LANGS, langsFor } from '../../src/i18n';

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

describe('切り上げの単位の記事', () => {
  it('本文に書いた数字が、計算ツールの結果と一致する', () => {
    const all = KIZAMI.people.flatMap((n) => KIZAMI.units.map((u) => ({ n, u, ...leftover(n, u) })));
    expect(all.reduce((a, r) => a + r.cases, 0)).toBe(79200);
    expect(KIZAMI.units.map((u) => leftover(10, u).avg)).toEqual([495, 2495, 4995]);
    expect(leftover(10, 1000).max).toBe(9990);
    expect([leftover(5, 100).avg, leftover(30, 100).avg]).toEqual([245, 1495]);
    for (const r of all) {
      const [lo, hi] = { 100: [0, 0], 500: [14.9, 15.2], 1000: [54, 54.6] }[r.u];
      expect(r.overRate, `${r.n}人/${r.u}円`).toBeGreaterThanOrEqual(lo!);
      expect(r.overRate, `${r.n}人/${r.u}円`).toBeLessThanOrEqual(hi!);
      if (r.u === 100) expect(r.maxRate).toBeLessThan(3.4);
      expect(Math.abs(r.avg / ((r.n * r.u) / 2) - 1)).toBeLessThan(0.03);
    }
    const one = (expense: number, unit: number) => { const r = calculate({ expense, people: 10, organizers: 1, discount: 0, profit: 0, profitMode: 'total', unit }); return r.ok ? [r.guestPrice, r.actualProfit] : null; };
    expect(KIZAMI.units.map((u) => one(38600, u))).toEqual([[3900, 400], [4000, 1400], [4000, 1400]]);
    expect(KIZAMI.units.map((u) => one(41000, u))).toEqual([[4100, 0], [4500, 4000], [5000, 9000]]);
  });
});

describe('検索と広告の対象', () => {
  it('日本語だけが対象で、解説記事は4言語だけにある', () => {
    expect(isIndexed('ja')).toBe(true);
    expect(isIndexed('en')).toBe(false);
    expect(langsFor('/column/keisha-warikan/')).toEqual(['ja', 'en', 'ko', 'zh']);
    expect(langsFor('/faq/')).toEqual(['ja', 'en', 'ko', 'zh']);
    expect(langsFor('/guide/').length).toBe(20);
  });
  it('やめた記事は残っておらず、転送先が実在する', () => {
    const lines = readFileSync('public/_redirects', 'utf8').split('\n').filter((l) => l && !l.startsWith('#')).map((l) => l.split(' '));
    const froms = new Set(lines.map((l) => l[0]));
    const gone = ['wbgt-event', 'bbq-shokuchudoku', 'allergy-kanji', 'kyusei-alcohol', 'insyu-shuhensha', 'tabenokoshi-3010', 'kaisha-nomikai-1man'];
    const want = [
      ...['', '/en', '/ko', '/zh'].flatMap((l) => gone.map((g) => `${l}/column/${g}`)),
      ...LANGS.filter((l) => !COLUMN_LANGS.includes(l)).flatMap((l) => [`/${l}/column`, `/${l}/faq`]),
    ].flatMap((u) => [u, `${u}/*`]);
    const star = lines.findIndex((l) => l[0]!.includes('*'));
    expect(lines.slice(star).every((l) => l[0]!.includes('*'))).toBe(true); // 固定の行が先
    expect(lines.length - star).toBeLessThanOrEqual(100);
    expect([...froms].sort()).toEqual(want.sort());
    for (const [from, to, code] of lines) {
      expect(code).toBe('301');
      const s = /\/column\/([^/*]+)/.exec(from!)?.[1];
      if (s) expect(SLUGS).not.toContain(s);
      const t = /\/column\/([^/]+)\/$/.exec(to!)?.[1];
      if (t) expect(SLUGS).toContain(t);
    }
  });
});
