// 週次メール用の整形。スマホで1行が折り返さない長さにそろえる。
export const LINE = '--------------------';
const MAX = 38; // 半角=1、全角=2
const size = (s: string) => [...s].reduce((a, c) => a + (c.charCodeAt(0) < 0x2e80 && c !== '…' ? 1 : 2), 0);
/** 長い行は「…」で省略する。末尾の数字(「:12回」「(12回)」)は残す */
export function clip(line: string, max = MAX): string {
  if (size(line) <= max) return line;
  const tail = /(?:[:：]\s*[\d,]+\S{0,3}|[(（][\d,]+\S{0,3}[)）])$/.exec(line)?.[0] ?? '';
  const room = max - size(tail) - 2;
  let head = '';
  for (const c of line.slice(0, line.length - tail.length)) {
    if (size(head + c) > room) break;
    head += c;
  }
  return `${head}…${tail}`;
}
/** 前週との差。変わらないときは何も付けない */
export const delta = (a: number, b: number) => (a === b ? '' : ` 前週${a > b ? '+' : '-'}${Math.abs(a - b)}`);

export interface Advice { why: string; todo: string }
/** 分析と次の打ち手。多いと読まれないので2件まで */
export const advice = (list: Advice[]) => (list.length ? list : [{ why: '大きな問題なし', todo: 'このまま様子を見る' }])
  .slice(0, 2).flatMap((a) => [`分析:${a.why}`, `対策:${a.todo}`]);
