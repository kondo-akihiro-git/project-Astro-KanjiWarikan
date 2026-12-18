import type { Translation } from '../types';

export const EN_B1: Translation[] = [
  {
    slug: 'shinshihei-shukin',
    title: 'Collecting Money with Japan’s New Banknotes: Are Old Notes Still Valid? Change and Checks',
    description: 'Japan’s new banknotes were issued from July 3, 2024. Based on the Bank of Japan’s explanation, this article covers whether old notes stay valid and how to prepare change with a worked example.',
    lead: 'New notes are now in circulation, so party money often comes in a mix of new and old bills. Here is what an organizer should know, following the Bank of Japan’s explanation.',
    sections: [
      { h: 'The start of the new notes, and what happens to old ones', p: [
        'According to the Bank of Japan’s page on the new banknotes, issuance began on July 3, 2024. The new ¥10,000 note carries a portrait of Shibusawa Eiichi.',
        'The Bank of Japan explains that the previous notes remain valid after the new ones are issued, so you do not need to exchange them. Receiving an old note when you collect money is not a problem.' ] },
      { h: '“Old notes will stop working” is wrong information', p: [
        'The Bank of Japan warns people to beware of false information, such as claims that the previous notes will become unusable, and of fraud.',
        'If a participant asks whether old notes still work, share the Bank’s explanation. If a stranger contacts you saying they will “collect” or “exchange” old notes, do not respond.' ] },
      { h: 'Working out the change', p: [
        'With new or old notes, the real headache when collecting money is change. Let us use the same case as the calculator example: ¥3,700 each (cost ¥30,000, 10 people, organizer free, 9 paying guests).',
        'Someone paying ¥3,700 with a ¥5,000 note needs ¥1,300 back; with a ¥10,000 note, ¥6,300. If all 9 pay with ¥5,000 notes, you need ¥11,700 in change in total.',
        'Prepare ¥1,000 notes and ¥100 coins in advance, or collect by bank transfer beforehand, to cut the work on the day.' ] },
      { h: 'What to decide before you collect', p: [
        'Writing in your notice how to pay, for example “any note is fine” or “please pay the exact amount to avoid change”, reduces confusion on the day.',
        'Which notes a ticket machine or vending machine accepts can differ by the shop or company that owns it. If your event uses a ticket machine, check with the shop beforehand.' ] },
    ],
    tips: [
      { h: 'You do not need to exchange money', p: 'The Bank of Japan says previous notes remain valid after the new ones are issued, so there is no need to swap them. You do not have to get new notes just to collect party money.' },
      { h: 'Prepare ¥1,000 notes before collecting', p: 'When many people pay with ¥5,000 notes, you run out of ¥1,000 notes first. Having about ¥1,000 times the number of attendees on hand is a safe margin. Advance bank transfers remove this chore.' },
    ],
    faq: [
      { q: 'Can I still use old banknotes after the new ones came out?', a: 'Yes. The Bank of Japan explains that the previous notes remain valid after the new ones are issued.' },
      { q: 'Should I exchange to new notes for collecting money?', a: 'The Bank of Japan says there is no need to exchange them, so exchanging is not necessary.' },
      { q: 'What if someone says they will “collect” old notes?', a: 'The Bank of Japan warns about false information and fraud, such as claims that old notes will become unusable. Do not respond, and check official announcements.' },
    ],
    sources: ['Bank of Japan, “Banknote redesign and coin minting” (Japanese)', 'Bank of Japan, “Notes on exchange after the new notes are issued” (Japanese)', 'Bank of Japan, “Features of the new banknotes” (Japanese)'],
  },
  {
    slug: 'ryoshusho-inshi',
    title: 'Do Party Receipts Need a Revenue Stamp?: Under ¥50,000 Is Exempt, and How the Amount Is Written Matters',
    description: 'Stamp duty on a receipt does not apply when the stated amount is under ¥50,000. Using the National Tax Agency’s explanations, this article covers how tax wording changes the stated amount, receipts organizers issue, and the penalty tax.',
    lead: 'Do a restaurant’s receipt, or the note an organizer gives to a participant, need a revenue stamp? Here are the amount rule and the wording, following the National Tax Agency’s Tax Answers.',
    sections: [
      { h: 'Whether a stamp is needed depends on the amount', p: [
        'According to the National Tax Agency’s Tax Answers, a receipt whose stated amount is under ¥50,000 is a tax-exempt document and no stamp duty applies.',
        'For ¥50,000 or more, the way the amount is written on the receipt matters. The next section explains with a party example.' ] },
      { h: 'How consumption tax is written changes the stated amount', p: [
        'When the consumption tax amount is stated separately, it is not included in the stated amount (for type 1, type 2 and type 17 documents). If it says “of which consumption tax”, the amount before tax counts; if it only says “including 10% tax” or “(tax included)”, the amount with tax counts.',
        'In the Agency’s example, a receipt for goods of ¥48,000 plus consumption tax of ¥4,800, total ¥52,800, has a stated amount of ¥48,000. That is under ¥50,000, so it is exempt. The same ¥52,800 written only as tax-included has a stated amount of ¥52,800, which is ¥50,000 or more.' ] },
      { h: 'The note an organizer gives to participants', p: [
        'For an individual, receiving money connected with private daily life, apart from business, is a “receipt not related to business” and stamp duty does not apply (Tax Answer No. 7125). The page also says that acts as a “merchant” count as business.',
        'A note an organizer gives after collecting money for a private party among friends or colleagues seems to fall under this idea. If the situation differs, such as a company event, check with the tax office.' ] },
      { h: 'If the stamp is not affixed', p: [
        'If a stamp was required but the tax was not paid by the time the document was made, a penalty tax of three times the original stamp duty is collected. Filing a voluntary notice reduces it to 1.1 times, but not if you file after you could foresee an inspection.',
        'If you are unsure how a restaurant wrote the amount on its receipt, asking the restaurant on the spot is the quickest and surest way.' ] },
    ],
    tips: [
      { h: 'Ask for a receipt that shows the tax', p: 'If “of which consumption tax” is written, the tax is left out of the stated amount, which can help with the ¥50,000 test. When you pay, ask whether the tax can be shown separately.' },
      { h: 'The ¥50,000 is per receipt, not per person', p: 'What is tested is the amount written on the receipt, not the amount per person. For a 10-person party with a total of ¥52,800, the receipt amount is ¥52,800.' },
    ],
    faq: [
      { q: 'If a receipt is under ¥50,000, is a stamp unnecessary?', a: 'In the National Tax Agency’s Tax Answers, a receipt with a stated amount under ¥50,000 is a tax-exempt document. No stamp duty applies.' },
      { q: 'What if the amount with tax exceeds ¥50,000?', a: 'If the consumption tax is stated separately, the amount without it is the stated amount. If it only says tax included, the amount with tax is the stated amount.' },
      { q: 'What happens if I forget the stamp?', a: 'A penalty tax of three times the original stamp duty is collected. A voluntary notice reduces it to 1.1 times, but not once an inspection can be foreseen.' },
    ],
    sources: ['National Tax Agency, Tax Answer No. 7124, “Stated amount of contracts with consumption tax shown separately” (Japanese)', 'National Tax Agency, Tax Answer No. 7125, “Receipts not related to business” (Japanese)', 'National Tax Agency, Tax Answer No. 7131, “When stamp duty was not paid” (Japanese)'],
  },
  {
    slug: 'kaisha-nomikai-1man',
    title: 'Company Dinners and Entertainment Expenses: The ¥10,000-per-Person Rule and Five Records to Keep',
    description: 'Food and drink costs of up to ¥10,000 per person are excluded from entertainment expenses. Based on the National Tax Agency’s explanation, this covers the division, the ¥5,000 rule until March 2024, and records an organizer should keep.',
    lead: 'If you are asked to organize a dinner with business partners, dividing the cost and keeping records is part of the job. Here are the rule and the records, following Tax Answer No. 5265.',
    sections: [
      { h: 'The idea of “¥10,000 or less per person”', p: [
        'When a company dines with business partners, the cost is treated as “entertainment expenses” in tax calculations, and the amount that can be deducted is limited.',
        'According to the National Tax Agency’s Tax Answer No. 5265, food and drink costs where the amount divided by the number of participants is ¥10,000 or less are excluded from entertainment expenses. This applies only if you keep a document with the required details. The test also depends on how the company treats consumption tax (before or after tax).' ] },
      { h: 'The standard went from ¥5,000 to ¥10,000', p: [
        'The same page has a note: for food and drink paid on or before March 31, 2024, the standard amount is ¥5,000 or less. The ¥10,000 standard is used for later payments.',
        'Older articles and materials may say ¥5,000. Match the date of your event with the date of the material.' ] },
      { h: 'Five records to keep', p: [
        'To use the ¥10,000 standard, keep a document with these: (1) the date, (2) the names of the clients or suppliers who took part and their relationship to you, (3) the number of participants, (4) the cost, and the name and address of the restaurant, and (5) anything else needed to show it was a food and drink cost.',
        'An organizer who gathers the restaurant’s receipt and the guest list right after the event avoids trouble later.' ] },
      { h: 'Internal-only dinners are different', p: [
        'In the page’s wording, entertainment solely for a company’s own officers or employees is excluded from this ¥10,000 rule. How a dinner among colleagues is treated cannot be told from this page.',
        'Please ask your company’s accounting staff or a tax accountant. This article does not give tax advice.' ] },
    ],
    tips: [
      { h: 'Exactly ¥10,000 counts as “or less”', p: 'The standard is “¥10,000 or less”. ¥80,000 split among 8 people is ¥10,000 each, which qualifies. Even ¥1 more falls outside it.' },
      { h: 'Redo the division with the actual head count', p: 'The number used is the number of people who took part. If people drop out or are added on the day, divide again.' },
    ],
    faq: [
      { q: 'Up to how much per person is excluded from entertainment expenses?', a: 'In Tax Answer No. 5265, food and drink costs where the amount divided by participants is ¥10,000 or less are excluded, if you keep a document with the required details.' },
      { q: 'Since when is the ¥10,000 standard used?', a: 'The page notes that for costs paid on or before March 31, 2024 (Reiwa 6), the standard is ¥5,000 or less. The ¥10,000 standard applies to later payments.' },
      { q: 'Can it be used for company-only parties?', a: 'In the page’s wording, entertainment solely for a company’s own officers or employees is excluded from this standard. Ask your accounting staff or a tax accountant.' },
    ],
    sources: ['National Tax Agency, Tax Answer No. 5265, “Scope of entertainment expenses and calculation of the non-deductible amount” (Japanese)'],
  },
];
