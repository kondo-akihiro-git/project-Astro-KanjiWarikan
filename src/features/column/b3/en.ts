import type { Translation } from '../types';

export const EN_B3: Translation[] = [
  {
    slug: 'invoice-ryoshusho',
    title: 'The Invoice System and Party Receipts: Six Required Items and Simplified Invoices from Restaurants',
    description: 'When a company pays for a dinner, does the receipt count as an invoice? Based on the National Tax Agency’s explanation, this covers the six required items, receipts as invoices and the restaurants’ simplified invoice.',
    lead: 'If you organize a company dinner, how you get the receipt matters. Here is what to check, following the National Tax Agency’s invoice-system pages.',
    sections: [
      { h: 'What is an invoice?', p: [
        'According to the National Tax Agency (NTA), an invoice (qualified invoice) is a document in which a seller tells a buyer the applicable tax rate and consumption tax amount. To claim input tax credit, a buyer must in principle receive an invoice from a registered seller and keep it.',
        'It need not be called an “invoice.” A receipt or a delivery note counts if it has the required items.' ] },
      { h: 'The six required items', p: [
        'The NTA lists these: (1) name of the recipient, (2) name of the seller and registration number, (3) date of the transaction, (4) details of the transaction (noting reduced-rate items), (5) total consideration and applicable rate for each of 10% and 8%, (6) consumption tax amount for each of 10% and 8%.',
        'The registration number is notified by the tax office after a seller registers. Check whether it appears on the receipt after the dinner.' ] },
      { h: 'Restaurant receipts are simplified invoices', p: [
        'Retailers, restaurants and taxi companies that sell to an unspecified public can issue a simplified invoice (qualified simplified invoice). It may omit the recipient’s name and show either the rate or the tax amount.',
        'The NTA’s page does not detail exactly when a restaurant receipt counts as an invoice. If unsure, ask the restaurant and your company’s accounting staff.' ] },
      { h: 'What an organizer does before and after', p: [
        'Before the event, ask whether the restaurant is a registered issuer and whether it can write the company name and registration number on the receipt. After the event, check the items on the receipt right away.',
        'Collect from guests by dividing the cost per person. For example, ¥52,800 split among 8 people is ¥6,600. Also check that the receipt total matches the amount you collected.' ] },
    ],
    tips: [
      { h: 'Ask for the company name instead of a blank', p: 'A simplified invoice may omit the recipient, but when a company handles it as an expense, having the name makes the accounting staff’s checks easier.' },
      { h: 'There are transitional measures, so ask accounting', p: 'The NTA’s page says that until the end of September 2031, a set share of input tax can be deducted even without keeping an invoice. Ask your accounting staff which applies to your company.' },
    ],
    faq: [
      { q: 'Can a receipt be an invoice?', a: 'The NTA says that not only invoices, but any document with the required items, such as a receipt or delivery note, regardless of its name, can be an invoice.' },
      { q: 'Does a restaurant receipt need the recipient’s name?', a: 'A simplified invoice from a restaurant may omit it. However, for the company’s handling it helps to have the name written.' },
      { q: 'What must an invoice contain?', a: 'Six items: the recipient’s name, the seller’s name and registration number, the date, the details, the total and rate for each tax rate, and the consumption tax for each rate.' },
    ],
    sources: ['National Tax Agency, “About the invoice system” (Japanese)', 'National Tax Agency, “Feature: Invoice system” (Japanese)'],
  },
];
