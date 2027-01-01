import { describe, expect, it } from 'vitest';
import { clip } from '../../functions/_lib/text';
import { countryName, pageName, refName } from '../../functions/_lib/report';

describe('週次メールの整形', () => {
  it('長い行は省略し、末尾の回数は残す', () => {
    expect(clip('短い行:1回')).toBe('短い行:1回');
    const long = clip(`${'とても長い動画の題名'.repeat(4)}(12回)`);
    expect(long).toMatch(/…\(12回\)$/);
    expect(long.length).toBeLessThan(24);
  });
  it('内部のアドレスや国コードを分かる名前にする', () => {
    expect(pageName('/')).toBe('割り勘の計算画面');
    expect(pageName('/en/faq')).toBe('英語版 よくある質問');
    expect(pageName('/x/')).toBe('その他のページ');
    expect(pageName('/column/nomikai-none/')).toBe('記事「解説記事」');
    expect(pageName('/column/keisha-warikan')).toBe('記事「傾斜割り勘とは」');
    expect(refName('www.google.com')).toBe('Google検索');
    expect(refName('直接・ブックマーク・アプリ内')).toBe('直接アクセス');
    expect(countryName('DE')).toBe('ドイツ');
    expect(countryName('不明')).toBe('不明');
  });
});
