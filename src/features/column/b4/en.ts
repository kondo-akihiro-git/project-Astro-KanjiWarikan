import type { Translation } from '../types';

export const EN_B4: Translation[] = [
  {
    slug: 'warikan-kizami',
    title: 'Round a Split Bill to 100, 500 or 1,000 Yen? | Leftovers Calculated for 79,200 Cases',
    description: 'How much is left over when each share is rounded up to 100, 500 or 1,000 yen? We calculated 79,200 cases for groups of 5 to 30 and list the average leftover by group size, plus how to choose.',
    lead: 'Collecting in 1,000 yen steps is easy, but it leaves more money over. We calculated exactly how much, using the same code as our calculator.',
    sections: [
      { h: 'What we calculated', p: [
        'Group sizes were 5, 8, 10, 15, 20 and 30. Bills covered every 10-yen step where the share is at least 3,000 yen and under 6,000 yen. Everyone pays the same amount, rounded up.',
        'That gives 26,400 combinations of bill and group size. Each was calculated for 100, 500 and 1,000 yen steps, 79,200 cases in total. This is a calculation, not a survey, so anyone using the same conditions gets the same numbers.' ] },
      { h: 'Finding 1: the average leftover is half of “people × step”', p: [
        'For 10 people, the average leftover was 495 yen at 100-yen steps, 2,495 yen at 500 and 4,995 yen at 1,000. For other sizes, too, the average is almost half of “people × step.”',
        'So you can estimate without a table: 20 people at 500-yen steps is 20 × 500 ÷ 2 = about 5,000 yen. The largest leftover is about twice that.' ] },
      { h: 'Finding 2: at 1,000-yen steps, over half the cases leave 10% or more', p: [
        'The leftover reached 10% of the bill in 0% of cases at 100-yen steps, about 15% at 500 and about 54% at 1,000. With 1,000-yen steps, more than one time in two you hold extra cash worth a tenth of the bill.',
        'At 100-yen steps, the leftover stays within about 3% of the bill.' ] },
      { h: 'The same 10 people, very different results', p: [
        'With a 38,600 yen bill for 10, the share is 3,860 yen. At 100-yen steps it is 3,900 yen with 400 yen left. At both 500 and 1,000 it is 4,000 yen with 1,400 yen left. Collecting only 1,000-yen notes costs each person about 140 yen here.',
        'With a 41,000 yen bill for 10, the share is 4,100 yen. At 100-yen steps nothing is left, but at 500 it is 4,500 yen with 4,000 yen left, and at 1,000 it is 5,000 yen with 9,000 yen left. A bill only 2,400 yen higher calls for a different step.' ] },
      { h: 'How we would choose', p: [
        'Start with 100-yen steps. If the share is just under a round thousand (such as 3,800 to 4,000 yen), going up to 1,000-yen steps costs each person 200 yen at most, so collecting notes only is easier.',
        'If the share is just over a thousand, like 4,100 yen, we would avoid 1,000-yen steps. If you collect by payment app, no coins are needed, so 100-yen steps are fine.',
        'This is our own guide based on the calculation. Adjust it to your group and how you collect.' ] },
    ],
    tips: [
      { h: 'With a large leftover, decide its use before collecting', p: 'If 4,000 yen is left among 10 people, returning 400 yen each needs coins again. Saying “the leftover goes to the after-party” beforehand saves both the returning and the explaining.' },
      { h: 'Per person, the leftover hardly depends on group size', p: 'At 100-yen steps the average is 245 yen for 5 people and 1,495 yen for 30, but per person both are about 50 yen. Watch the step size rather than the group size.' },
    ],
    faq: [
      { q: 'What step should I round a split bill to?', a: 'If unsure, 100 yen. In our calculation, for shares of 3,000 to 6,000 yen the leftover stayed within about 3% of the bill. If the share is just under a round thousand, 1,000-yen steps also make little difference.' },
      { q: 'How much is left over at 1,000-yen steps?', a: 'On average about “people × 500 yen.” For 10 people the average was 4,995 yen and the largest 9,990 yen.' },
      { q: 'Why not round to the nearest instead of up?', a: 'Rounding to the nearest leaves you short in about half the cases, and the organizer often ends up covering it. We suggest rounding up.' },
    ],
    sources: ['The calculation code used here (Kanji Warikan, public on GitHub)', 'The code that builds the table (Kanji Warikan, public on GitHub)'],
  },
];
