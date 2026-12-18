import type { Translation } from '../types';

export const EN_B3: Translation[] = [
  {
    slug: 'wbgt-event',
    title: 'Reading the Heat Index (WBGT) for Outdoor Events: 31 or More Means Stop Exercise, and a Guide for Organizers',
    description: 'The heat index (WBGT) to check for outdoor events such as barbecues and picnics. This covers the Ministry of the Environment’s categories and the values behind heatstroke alerts, with a drinks-budget example.',
    lead: 'At summer barbecues and outdoor events, an organizer sometimes has to decide whether to cancel or postpone. Here is how to read the heat index, following the Ministry of the Environment’s heatstroke information site.',
    sections: [
      { h: 'What is the heat index (WBGT)?', p: [
        'According to the Ministry of the Environment’s site, the heat index was proposed in the United States in 1954 to prevent heatstroke. Its unit is degrees Celsius, but the value differs from air temperature.',
        'It takes in three things: humidity, the surrounding heat environment such as sunshine and radiation, and air temperature. At the same temperature, a humid or sunny day gives a higher heat index.' ] },
      { h: 'Five categories and exercise guidance', p: [
        'The heat index has five categories. 31 or more is “danger”: stop exercise in principle. 28 to under 31 is “severe warning”: stop strenuous exercise. 25 to under 28 is “warning”: rest actively. 21 to under 25 is “caution”: drink actively. Under 21 is “almost safe”: drink as needed.',
        'For “severe warning,” breaks and water and salt every 10 to 20 minutes are advised. Use these categories as a guide for barbecues and picnics too.' ] },
      { h: 'The values behind the alerts', p: [
        'A heatstroke alert is issued when the forecast daily maximum heat index at any monitoring point in a prefectural forecast area reaches 33 for the next day or the same day. A special heatstroke alert is issued when it is expected to reach 35 at all points in a prefecture, among other conditions.',
        'On days with an alert, consider canceling, postponing or changing the time. The ministry’s page asks managers of events to consider cancellation or postponement if proper measures cannot be taken.' ] },
      { h: 'Preparation and a drinks budget', p: [
        'Frequent breaks, water and salt, and a cool place are the basics. Check on older people, children, people with chronic illness and people with obesity. Loosening clothing, wetting the skin and fanning, and cooling with ice are also listed.',
        'Estimate drinks from an amount per person. At 1,000 mL each for 12 people, that is 12,000 mL, or six 2-liter bottles. At ¥150 each (an example), that is ¥900, or ¥75 per person. Build it into the event cost beforehand so you do not struggle when collecting.' ] },
    ],
    tips: [
      { h: 'Check the heat index on the morning of the event', p: 'The ministry’s site shows the heat index by location. Note that the site says its 2026 information service ended on October 21 and is due to start again in late April.' },
      { h: 'Decide the cost of cancellation beforehand', p: 'Outdoor events can be canceled or postponed by weather. Writing in the notice who shares the venue and food cancellation fees, and how, prevents arguments.' },
    ],
    faq: [
      { q: 'At what heat index is an outdoor event canceled?', a: 'In the ministry’s table, 31 or more is “danger” and exercise is stopped in principle. At 28 to under 31, “severe warning,” strenuous exercise is stopped. Decide according to the event and people’s condition.' },
      { q: 'Is the heat index the same as the temperature?', a: 'No. It combines humidity, the surrounding heat environment such as sunshine and radiation, and air temperature. The unit is ℃, but the value differs from the temperature.' },
      { q: 'When is a heatstroke alert issued?', a: 'When the forecast daily maximum heat index for the next day or the same day reaches 33 at any point in a prefectural forecast area.' },
    ],
    sources: ['Ministry of the Environment, Heatstroke Prevention Information site, “What is the heat index?” (Japanese)', 'Ministry of the Environment, Heatstroke Prevention Information site, “About heatstroke alerts” (Japanese)', 'Ministry of the Environment, Heatstroke Prevention Information site, “About special heatstroke alerts” (Japanese)'],
  },
  {
    slug: 'bbq-shokuchudoku',
    title: 'Preventing Food Poisoning at Barbecues: Heat to 75°C for One Minute, and a Food Budget',
    description: 'Food-poisoning prevention for organizers of barbecues and grill parties. Based on the Ministry of Health, Labour and Welfare’s explanation, this covers the three principles, how to cook meat, storing leftovers, and a food budget example.',
    lead: 'At a party where meat is grilled, preventing food poisoning is part of an organizer’s job. Here are cooking guidelines and preparations, following the ministry’s explanation.',
    sections: [
      { h: 'Three principles of prevention', p: [
        'In the ministry’s “Preventing food poisoning at home,” the principles for bacterial food poisoning are three: do not let bacteria get on food, do not let them multiply, and kill them. Viral food poisoning has separate principles.',
        'Applied to a party: keep tools for raw meat apart from tools for eating, carry food cold, and cook thoroughly.' ] },
      { h: 'How to cook meat', p: [
        'The ministry’s “Cook meat well” says most pathogens die when heated to 75°C for at least one minute. Ground-meat products such as hamburger patties must be cooked through to the center.',
        'It also explains that Campylobacter food poisoning is frequent from half-raw or undercooked chicken dishes such as chicken sashimi and tataki. Beef liver may not be eaten raw, pork and offal may not be sold for raw eating, and game such as boar and deer must not be eaten raw.' ] },
      { h: 'Preparation and leftovers', p: [
        'Put food needing refrigeration into the fridge right after buying. A fridge at 10°C or below and a freezer at −15°C or below are the guide. Food before and after cooking must not be left at room temperature for long.',
        'Divide leftovers into shallow containers and cool them quickly. Throw away anything left too long. Reheat to 75°C or more. Wash knives and cutting boards used for raw meat or fish and pour hot water over them before reuse.' ] },
      { h: 'Estimating the food cost', p: [
        'Estimate food from the amount and price per person. For 12 people, 200 g of meat each, at ¥300 per 100 g (an example), that is ¥600 each and ¥7,200 in total.',
        'Add vegetables, drinks, charcoal and the venue fee, then divide by the head count. Telling people the cost outlook first means you do not need to collect more on the day.' ] },
    ],
    tips: [
      { h: 'Judge by whether the center is cooked, not by the color outside', p: 'The outside can look done while the center is raw. For thick meat and ground-meat dishes, cut and check the center. The ministry’s guide is 75°C or more at the center for at least one minute.' },
      { h: 'Do not pick up cooked meat with tongs used on raw meat', p: 'Keep tools used on raw meat apart from those used for eating. The ministry’s pages do not detail how to separate tools, but it is a simple way to follow the “do not let bacteria get on food” principle.' },
    ],
    faq: [
      { q: 'How long should meat be heated?', a: 'The ministry says most pathogens die when heated to 75°C for at least one minute. Ground-meat products must be cooked through to the center.' },
      { q: 'Is chicken sashimi safe to eat?', a: 'The ministry explains that Campylobacter food poisoning is frequent from half-raw or undercooked chicken dishes such as sashimi and tataki. Cook chicken thoroughly.' },
      { q: 'How should leftovers be stored?', a: 'Divide them into shallow containers and cool quickly, and throw away anything left too long. Reheat to 75°C or more.' },
    ],
    sources: ['Ministry of Health, Labour and Welfare, “Preventing food poisoning at home” (Japanese)', 'Ministry of Health, Labour and Welfare, “Cook meat well before eating” (Japanese)'],
  },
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
  {
    slug: 'allergy-kanji',
    title: 'Parties with Guests Who Have Food Allergies: What Organizers Should Ask and How to Tell the Restaurant',
    description: 'When someone with a food allergy joins, what should an organizer ask, and how should the restaurant be told? Based on the Consumer Affairs Agency’s explanation, this covers the labeling rule for packaged processed foods and changes to the list.',
    lead: 'When a guest has a food allergy, one check by the organizer changes how safe the party is. Here is what to know, following the Consumer Affairs Agency’s explanation.',
    sections: [
      { h: 'Which foods have allergy labeling rules?', p: [
        'According to the Consumer Affairs Agency’s page, specified ingredients are set to prevent health harm, and packaged processed foods must state that they contain them.',
        'The obligation described there is for packaged processed foods. The page did not state a labeling obligation for dishes served at restaurants. When eating out, asking the staff directly is the sure way.' ] },
      { h: 'The list can change', p: [
        'In the agency’s notices, walnuts were added as a specified ingredient on March 9, 2023, and cashew nuts were added as a specified ingredient on April 1, 2026.',
        'The “items equivalent to specified ingredients” have also been revised: almonds were added on September 19, 2019, and macadamia nuts were added and matsutake mushrooms removed on March 28, 2024. Check the agency’s page for the current list.' ] },
      { h: 'What an organizer asks beforehand', p: [
        'When taking attendance, ask about foods people cannot eat. Keep the question simple: “Do you have allergies or foods you cannot eat?” For a food allergy, ask the person how severe it is and whether even a small amount is a problem.',
        'Share the answers only with the restaurant staff who need them, not with all guests. It is personal health information, so do not spread it carelessly.' ] },
      { h: 'Telling the restaurant, and the cost', p: [
        'When booking, tell the restaurant the names of the foods and how many people. For course meals, ask whether a separate dish can be prepared for that person and whether it costs extra.',
        'If a separate menu adds cost, decide first whether everyone shares it or the person pays. For example, an extra ¥1,000 shared by 10 people is ¥100 each. Put it in the notice.' ] },
    ],
    tips: [
      { h: 'Never say “a little is fine”', p: 'Some people react to tiny amounts. Put the person’s own judgment first, and do not let others urge “just a little.”' },
      { h: 'Watch shared platters and serving utensils', p: 'Using the same platter, chopsticks or tongs can transfer a food someone cannot eat. Separate serving utensils make the party safer.' },
    ],
    faq: [
      { q: 'What are specified ingredients?', a: 'Items the Consumer Affairs Agency set to prevent health harm. Packaged processed foods must state if they contain them.' },
      { q: 'Do restaurant dishes also need allergy labeling?', a: 'The agency’s page describes the obligation for packaged processed foods and did not state one for restaurant dishes. Ask the restaurant directly.' },
      { q: 'Have items been added recently?', a: 'According to the agency’s notices, walnuts were added on March 9, 2023, and cashew nuts on April 1, 2026.' },
    ],
    sources: ['Consumer Affairs Agency, “Information on food allergy labeling” (Japanese)', 'Consumer Affairs Agency, “About food allergies when eating out and ready-made meals” (Japanese)'],
  },
];
