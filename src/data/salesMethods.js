/**
 * "Which method fits your problem" on the Sales Consulting page. The methods belong to the
 * people named beside them, so the credit line must stay. The last item is "every step".
 */
const METHODS = [
  'CHAMP', 'SNAP Selling', 'SPIN Selling',
  'ValueSelling Framework', 'Sandler Selling System', 'The Sales Acceleration Formula',
]

const withMethods = (items) => items.map(([stage, problem, credit, text], i) => ({ method: METHODS[i], stage, problem, credit, text }))

export const SALES_METHODS = {
  en: {
    title: ['Twenty sales methods exist. ', 'Which one fits your problem?'],
    lead: ['Tap the place where your sale gets stuck, or ', ', and see which method fits.'],
    where: 'Where does your sale get stuck?',
    booking: 'Booking',
    items: withMethods([
      ['Enquiry', 'Plenty of enquiries. Few real buyers.', 'Challenges, Authority, Money, Prioritization', 'Begin with the need, and with who decides at home. Money comes after. People who are only looking drop out early, and politely.'],
      ['First call', 'They stop replying after one call.', 'From Jill Konrath', 'Made for busy people. Keep it short, be useful, stay close to what they want, and ask for one small next step.'],
      ['Site visit', 'Good visits, but no second visit.', 'From Neil Rackham', 'Fewer features, better questions: their situation, the problem, what it costs them, and what the right home would change.'],
      ['Price', 'Every talk ends in a discount.', 'From ValueSelling Associates', 'Tie the price to what this buyer gains, in the buyer’s own words, so that the team can hold it.'],
      ['Decision', 'They always say: we will let you know.', 'From David Sandler', 'Agree at the start how the talk will end: a clear yes, a clear no, or a date for the next step.'],
      ['every step', 'Two people sell. The rest only follow up.', 'From Mark Roberge', 'Hire, train and review by numbers, so that results do not hang on one or two stars.'],
    ]),
  },
  te: {
    title: ['ఇరవై సేల్స్ పద్ధతులు ఉన్నాయి. ', 'మీ సమస్యకు ఏది సరిపోతుంది?'],
    lead: ['మీ సేల్ ఎక్కడ ఆగిపోతుందో అక్కడ తాకండి, లేదా ', ' ఎంచుకోండి. ఏ పద్ధతి సరిపోతుందో చూడండి.'],
    where: 'మీ సేల్ ఎక్కడ ఆగిపోతోంది?',
    booking: 'బుకింగ్',
    items: withMethods([
      ['ఎంక్వైరీ', 'ఎంక్వైరీలు చాలా. నిజమైన కొనుగోలుదారులు కొద్దిమందే.', 'Challenges, Authority, Money, Prioritization', 'ముందు అవసరం, ఇంట్లో ఎవరు నిర్ణయిస్తారు అనే దానితో మొదలుపెట్టండి. డబ్బు మాట తర్వాత. ఊరికే చూసేవారు ముందుగానే, మర్యాదగా తప్పుకుంటారు.'],
      ['కాల్', 'ఒక్క కాల్ తర్వాత రిప్లై ఆపేస్తారు.', 'రూపకర్త: Jill Konrath', 'తీరిక లేని వారి కోసం రూపొందినది. చిన్నగా చెప్పండి, ఉపయోగపడండి, వారికి కావాల్సిన దానికే దగ్గరగా ఉండండి, ఒక చిన్న తర్వాతి అడుగు అడగండి.'],
      ['సైట్ విజిట్', 'విజిట్ బాగుంటుంది. రెండో విజిట్ ఉండదు.', 'రూపకర్త: Neil Rackham', 'ఫీచర్లు తక్కువ, మంచి ప్రశ్నలు ఎక్కువ: వారి పరిస్థితి, సమస్య, దాని వల్ల వారికి కలిగే నష్టం, సరైన ఇల్లు ఏమి మారుస్తుంది.'],
      ['ధర', 'ప్రతి చర్చ డిస్కౌంట్‌తోనే ముగుస్తుంది.', 'రూపకర్త: ValueSelling Associates', 'ఈ కొనుగోలుదారుకు కలిగే లాభానికి, వారి మాటల్లోనే, ధరను ముడిపెట్టండి. అప్పుడు టీమ్ ధరపై నిలబడగలదు.'],
      ['నిర్ణయం', 'ఎప్పుడూ ఒకటే మాట: చెప్తాం లెండి.', 'రూపకర్త: David Sandler', 'మాట ఎలా ముగియాలో మొదట్లోనే అనుకోండి: స్పష్టమైన అవును, స్పష్టమైన కాదు, లేదా తర్వాతి అడుగుకు ఒక తేదీ.'],
      ['ప్రతి దశ', 'ఇద్దరే అమ్ముతారు. మిగతా వారు ఫాలో-అప్ మాత్రమే చేస్తారు.', 'రచయిత: Mark Roberge', 'నియామకం, శిక్షణ, రివ్యూ అన్నీ అంకెల ఆధారంగా చేయండి. అప్పుడు ఫలితాలు ఒకరిద్దరు స్టార్‌లపైనే ఆధారపడవు.'],
    ]),
  },
}
