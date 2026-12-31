/**
 * "What your buyer is thinking" on the Sales Coaching page: eight known habits of the mind,
 * in the order a salesperson meets them in a property sale. Effect names stay in English
 * in both languages, so a reader can look them up.
 */
const NAMES = [
  'Mere exposure', 'Pratfall effect', 'Paradox of choice', 'Anchoring bias',
  'Endowment effect', 'Ben Franklin effect', 'Loss aversion', 'Hyperbolic discounting',
]

const withNames = (items) => items.map(([when, thought, text], i) => ({ name: NAMES[i], when, thought, text }))

export const BUYER_MIND = {
  en: {
    title: ['What your buyer is thinking, ', 'but will not say.'],
    lead: 'Eight habits of the mind, in the order you meet them in a property sale. Each one you understand opens the door a little more.',
    list: 'Eight habits of a buyer’s mind',
    next: 'Next:',
    again: 'Start again',
    items: withNames([
      ['Before the first call', 'I have seen this name before.', 'We like what we have met many times. Be seen often and be useful each time, long before you ask for a meeting.'],
      ['First meeting', 'At least they told me the truth.', 'A small fault, openly admitted, makes a capable person more likeable. Say what the project does not have, and everything else you say gains weight.'],
      ['Showing homes', 'Let us think about it.', 'With too many options, people often choose none. Listen first, then show three homes, not thirty.'],
      ['Talking price', 'Compared to what?', 'The first number a buyer hears becomes the measure for every number after it. Set it early, and set it with reasons.'],
      ['Site visit', 'This would be our room.', 'We value a thing more once it feels like ours. Let the family choose the room, stand on the balcony, place the sofa.'],
      ['Follow-up', 'They asked for my opinion.', 'People warm to someone they have helped. Ask for a small favour, such as their view on two floor plans, instead of one more “any update?” call.'],
      ['The decision', 'What if we lose it?', 'Losing hurts more than gaining pleases. Show honestly what waiting could cost. Never invent a “last unit”.'],
      ['The booking', 'Possession is three years away.', 'What is far away feels small. Bring a part of it into today: a clear next step, a date, a walk through a finished home.'],
    ]),
  },
  te: {
    title: ['మీ కొనుగోలుదారు మనసులో ఉన్నది, ', 'కానీ బయటకు చెప్పనిది.'],
    lead: 'మనసుకు ఉండే ఎనిమిది అలవాట్లు, ప్రాపర్టీ అమ్మకంలో అవి ఎదురయ్యే క్రమంలో. ఒక్కొక్కటి అర్థమయ్యే కొద్దీ తలుపు ఇంకొంచెం తెరుచుకుంటుంది.',
    list: 'కొనుగోలుదారు మనసుకు ఉండే ఎనిమిది అలవాట్లు',
    next: 'తర్వాత:',
    again: 'మళ్లీ మొదటి నుంచి',
    items: withNames([
      ['మొదటి కాల్‌కు ముందు', 'ఈ పేరు ఇంతకు ముందే చూశాను.', 'ఎక్కువసార్లు చూసినవి మనకు నచ్చుతాయి. మీటింగ్ అడగడానికి చాలా ముందు నుంచే తరచుగా కనిపించండి, ప్రతిసారీ ఉపయోగపడండి.'],
      ['మొదటి మీటింగ్', 'కనీసం నిజం చెప్పారు.', 'చిన్న లోపాన్ని దాచకుండా ఒప్పుకుంటే, సమర్థులైన వారు మరింత నచ్చుతారు. ప్రాజెక్ట్‌లో ఏది లేదో చెప్పండి, మీరు చెప్పే మిగతా మాటలకు విలువ పెరుగుతుంది.'],
      ['ఇళ్లు చూపించేటప్పుడు', 'కొంచెం ఆలోచించుకుంటాం.', 'ఎంపికలు ఎక్కువైతే చాలామంది ఏదీ ఎంచుకోరు. ముందు వినండి, తర్వాత మూడు ఇళ్లు చూపించండి, ముప్పై కాదు.'],
      ['ధర మాట్లాడేటప్పుడు', 'దేనితో పోలిస్తే?', 'కొనుగోలుదారు మొదట వినే అంకె, తర్వాత వచ్చే ప్రతి అంకెకు కొలత అవుతుంది. దాన్ని ముందుగానే, కారణాలతో చెప్పండి.'],
      ['సైట్ విజిట్', 'ఇది మా గది అవుతుంది.', 'మనది అనిపించిన దానికి మనం ఎక్కువ విలువ ఇస్తాం. కుటుంబాన్ని గది ఎంచుకోనివ్వండి, బాల్కనీలో నిలబడనివ్వండి, సోఫా ఎక్కడ పెట్టాలో చెప్పనివ్వండి.'],
      ['ఫాలో-అప్', 'వాళ్లు నా అభిప్రాయం అడిగారు.', 'తాము సహాయం చేసిన వారిపై మనుషులకు అభిమానం పెరుగుతుంది. “ఏమైనా అప్‌డేట్ ఉందా?” అనే మరో కాల్ బదులు, రెండు ఫ్లోర్ ప్లాన్‌లపై వారి అభిప్రాయం లాంటి చిన్న సహాయం అడగండి.'],
      ['నిర్ణయం', 'ఇది చేజారిపోతే?', 'లాభం ఇచ్చే ఆనందం కంటే నష్టం ఇచ్చే బాధ ఎక్కువ. ఆలస్యం వల్ల ఏమి కోల్పోవచ్చో నిజాయితీగా చూపించండి. లేని “చివరి యూనిట్”ను ఎప్పుడూ సృష్టించకండి.'],
      ['బుకింగ్', 'పొసెషన్‌కు ఇంకా మూడేళ్లు ఉంది.', 'దూరంగా ఉన్నది చిన్నదిగా అనిపిస్తుంది. దానిలో కొంత భాగాన్ని ఈరోజుకు తీసుకురండి: స్పష్టమైన తర్వాతి అడుగు, ఒక తేదీ, పూర్తయిన ఇంట్లో ఒక విజిట్.'],
    ]),
  },
}
