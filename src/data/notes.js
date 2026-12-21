/**
 * Rajiv's Notes (/notes): short notes from Rajiv Williams' own LinkedIn posts, Sep to Dec 2026.
 *
 * Source: LinkedIn data export (Shares.csv, 20 Dec 2026). Each note keeps his words. We only
 * cut LinkedIn-only lines (comment prompts, phone numbers, hashtags, tags, "carousel above")
 * and shorten the longer posts. The question (`q`) is our heading so people and search engines
 * can find the note; `lead` is his opening line. `post` links to the original post.
 *
 * Long newsletter essays live on /articles. Do not copy them here.
 * Before adding a note, check Rajiv sir is happy to show it on the site.
 */

const post = (id) => `https://www.linkedin.com/feed/update/urn:li:ugcPost:${id}/`

/** His two LinkedIn newsletters. Reader count is Rajiv sir's own figure (Dec 2026). */
export const NEWSLETTERS = [
  {
    name: 'The Luxury Briefs by RW',
    line: 'Luxury, simplified. How wealthy buyers think, and how to sell to them.',
    readers: 'Around 7,000 readers',
    href: 'https://www.linkedin.com/newsletters/realty-radar-by-rw-7271043126616567808/',
  },
  {
    name: 'Experiences Decoded by RW',
    line: "Life's experiences and observations, decoded. Stories from the sales floor and from leading teams.",
    readers: 'Around 7,000 readers',
    href: 'https://www.linkedin.com/newsletters/experiences-decoded-7332682421999415296/',
  },
]

export const NOTE_TOPICS = [
  {
    id: 'buyers',
    title: "Inside the buyer's mind",
    line: 'What a buyer means, as opposed to what they say.',
    notes: [
      {
        id: 'lost-the-deal-to-nobody',
        q: 'Who do you really lose a deal to?',
        lead: 'You lost the deal to nobody.',
        body: [
          'When a buyer disappears we assume a competitor got them. Often no competitor exists. The buyer simply did not decide, and doing nothing quietly won.',
          'We prepare for Project A versus Project B. Meanwhile the buyer is running a different comparison: buy now, or wait. Waiting offers no wrong decision, no commitment and no regret.',
          'So a presentation that only answers "why this property" has answered half the question. The other half is "why is this decision worth making now?" Not manufactured urgency. A real answer.',
          'Value sparks interest. Clarity builds confidence. Only a reason creates movement.',
        ],
        date: '2026-09-01',
        post: post('7500503030010880000'),
      },
      {
        id: 'price-is-too-high',
        q: 'What does "the price is too high" really mean?',
        lead: '"The price is too high" is the most misread sentence in real estate sales.',
        body: [
          'Buyers rarely reject the price. They reject uncertainty. When a buyer says "too expensive", what they usually mean is "I don\'t feel safe yet."',
          { list: ['Is this really the best location for me?', 'Will resale be hard later?', 'Will I fit in here?', 'What if I regret this?'] },
          'Most teams respond by defending the price. That only confirms the fear. The teams that close well in luxury do the opposite: clear the location doubt, show the resale picture honestly, let the buyer feel the lifestyle, then talk numbers.',
        ],
        date: '2026-10-12',
        post: post('7515249100154445824'),
      },
      {
        id: 'buyers-delay',
        q: 'Why do buyers delay instead of saying no?',
        lead: "Buyers don't reject. They delay.",
        body: [
          "Delay usually means one thing. They don't have enough clarity to decide.",
          "Your job isn't to push. It's to make the decision clear.",
        ],
        date: '2026-10-16',
        post: post('7516755763306938368'),
      },
      {
        id: 'discuss-with-the-family',
        q: 'What does "I need to discuss it with the family" mean?',
        lead: 'Most salespeople hear a polite no. Then they say "sure, I\'ll call you tomorrow", and the deal quietly begins dying.',
        body: [
          "The buyer isn't stalling. They are standing at the edge of a decision they can't yet defend. It often means one of three things:",
          { list: ["I'm not fully convinced.", 'I want another perspective before I commit.', "I'm not ready to defend this decision yet."] },
          'None of those are rejections. The better response is a question: "Of course. What would you like to be clearer about before you decide?" It gives the buyer permission to name the doubt they were too polite to raise.',
        ],
        date: '2026-09-03',
        post: post('7501239003531198464'),
      },
      {
        id: 'what-buyers-remember',
        q: 'What does a buyer remember after a site visit?',
        lead: "Ask a buyer 48 hours after a site visit what the ceiling height was. They won't know. You told them twice.",
        body: [
          'Now ask them how they felt about the project. That answer arrives instantly, and it decides whether you get a second meeting. Human memory does not store lists. It stores meaning.',
          'What survives is small: you understood what I wanted, that location makes sense for me, now I understand why this one stands out.',
          'Before your next presentation, write down the three sentences you want that buyer repeating at dinner. Build the meeting backwards from those. Coverage is not persuasion. Relevance is.',
        ],
        date: '2026-09-02',
        post: post('7500863211102158848'),
      },
      {
        id: 'amenities-and-luxury',
        q: 'Do amenities close luxury deals?',
        lead: "Amenities don't close luxury deals. Experience does.",
        body: ["Buyers don't choose features. They choose how a home fits their life.", 'Stop listing. Start aligning.'],
        date: '2026-10-15',
        post: post('7516393267651854336'),
      },
    ],
  },
  {
    id: 'selling',
    title: 'Site visits and follow-up',
    line: 'Where most deals are won or quietly lost.',
    notes: [
      {
        id: 'let-me-think-about-it',
        q: 'What should happen in the 48 hours after "let me think about it"?',
        lead: 'Most salespeople do one of two things. They chase, or they disappear. Both lose the deal.',
        body: [
          '"Let me think about it" is rarely a no. It is a question the buyer didn\'t ask out loud. Here is what I do in the next 48 hours.',
          {
            list: [
              'Before they leave, ask one question: "What would you need to see to feel sure?" Their answer is the real objection.',
              'Within 2 hours, send a short recap. The unit, the price, the payment plan and the one concern they raised.',
              'Within 24 hours, answer that concern. A floor plan, a site photo, a cost sheet or a call with the right person.',
              'Within 48 hours, ask for a decision: "Should I hold this unit for you, or should I release it?"',
            ],
          },
          "Buyers don't need more time. They need more clarity.",
        ],
        date: '2026-10-08',
        post: post('7513856190314082304'),
      },
      {
        id: 'follow-up-after-site-visit',
        q: 'How do you follow up after a site visit?',
        lead: "Your site visit wasn't the problem. Your follow-up was.",
        body: [
          '"We\'ll think about it" is not a no. It is a test of your follow-up.',
          {
            list: [
              'Hour 1: send the exact unit they loved. Floor, facing, view and price, in one message.',
              'Day 2: kill their one doubt. Answer only what they asked at site.',
              'Day 5: bring the real decision maker. Invite the family back for a second look.',
              'Day 10: give a real reason to decide. Never a fake deadline.',
            ],
          },
        ],
        date: '2026-12-19',
        post: post('7539872597321248768'),
      },
      {
        id: 'lost-on-trust',
        q: 'Are flat deals lost on price?',
        lead: "Most flat deals aren't lost on price. They're lost on trust.",
        body: [
          'Five moves that help close, with no pressure and no lies:',
          { list: ['Give before you ask.', 'Show the bigger flat first.', 'Admit one weakness.', 'Name their fear out loud.', 'End every site visit on a high.'] },
        ],
        date: '2026-12-17',
        post: post('7539238457852829696'),
      },
      {
        id: 'impressing-a-client',
        q: 'Does impressing a client build trust?',
        lead: 'The more you try to impress a client, the less they trust you.',
        body: ['Real credibility feels calm, simple and clear. Not pushy. Not desperate. Just certain.', 'Clients do not trust the most impressive person. They trust the one who understands them. Ask before you pitch, let them talk first, and be honest about limits.'],
        date: '2026-10-17',
        post: post('7517072570257494016'),
      },
      {
        id: 'skipping-a-step',
        q: 'Where are most deals actually lost?',
        lead: 'Most deals are not lost at the close. They are lost by skipping a step.',
        body: [{ list: ['Qualify first, and summarise their why.', 'Ask for the decision.', 'Follow up within a day.', 'Never discount in panic.'] }],
        date: '2026-10-30',
        post: post('7521843952203812864'),
      },
    ],
  },
  {
    id: 'teams',
    title: 'Leading a sales team',
    line: 'For sales heads, managers and founders.',
    notes: [
      {
        id: 'team-not-lazy',
        q: 'Is the sales team lazy, or is the system unclear?',
        lead: "Your team isn't lazy. Your system is unclear.",
        body: ['Hire for hunger. Coach in the field. Fix the system before blaming people.'],
        date: '2026-10-21',
        post: post('7518582707988172800'),
      },
      {
        id: 'habits-at-the-top',
        q: 'Where should a leader look before blaming the team?',
        lead: 'Before you blame the team, check the habits at the top.',
        body: ['Teams mirror their leader. Clear targets beat loud targets. Daily reviews beat monthly blame.'],
        date: '2026-11-06',
        post: post('7524431712211365888'),
      },
      {
        id: 'new-hires-quit',
        q: 'Why do new sales hires quit?',
        lead: 'Your new hires are not quitting the job. They are quitting the confusion.',
        body: [{ list: ['No onboarding plan.', 'Targets before training.', 'No one coaching them.'] }, 'Fix these three and retention climbs.'],
        date: '2026-10-27',
        post: post('7520756455852036096'),
      },
      {
        id: 'every-answer',
        q: 'Should a sales manager give the team every answer?',
        lead: 'If you give your team every answer, they will never think for themselves.',
        body: ['Stop fixing every problem. Start asking better questions. Reps learn faster and close with confidence.'],
        date: '2026-10-25',
        post: post('7520031846978441216'),
      },
      {
        id: 'motivation-or-discipline',
        q: 'What matters more in sales, motivation or discipline?',
        lead: 'Motivation fades by Wednesday. Discipline shows up every day.',
        body: [{ list: ['Same start time, every day.', 'A fixed follow-up cadence.', 'Stick to the plan in bad weeks.'] }],
        date: '2026-11-07',
        post: post('7524743558524932096'),
      },
      {
        id: 'founder-decisions',
        q: 'If every decision needs the founder, do you have a company?',
        lead: 'If every approval, every discount, every hire and every exception waits for one person, the company does not have leadership. It has a decision bottleneck.',
        body: [
          'Delegation is not losing control. It is designing where control should live.',
          {
            list: [
              'Define decision rights by value and risk, not by hierarchy alone.',
              'Give leaders clear thresholds for what they can decide without escalation.',
              'Set the data a decision needs, so decisions below the founder are still informed ones.',
              'Keep escalation for the few decisions that genuinely need the top.',
            ],
          },
          "A company cannot scale at the speed of one person's approval.",
        ],
        date: '2026-09-16',
        post: post('7505906970198126594'),
      },
    ],
  },
  {
    id: 'developers',
    title: 'For developers',
    line: 'Launches, channel partners and the sales gallery.',
    notes: [
      {
        id: 'own-sales-team',
        q: 'Would you buy a home from your own sales team?',
        lead: 'Send someone anonymously to your sales gallery.',
        body: [
          "Does your salesperson understand the customer's requirements, or do they simply start presenting the property? Can they explain the total cost, the possession timeline, and how your project compares with others? After the customer leaves, is there a personal follow-up, or just another promotional message?",
          'Experience your sales process as a customer. You might discover what your monthly sales reports are missing.',
        ],
        date: '2026-12-04',
        post: post('7534493158643130368'),
      },
      {
        id: 'launch-and-positioning',
        q: 'Can a launch campaign fix weak positioning?',
        lead: 'A launch campaign cannot rescue weak positioning.',
        body: [
          "A launch can only buy attention. If the market doesn't understand who the project is for and why it is different, more impressions simply spread that confusion to a larger audience, faster.",
          'The work has to happen before the media spend: the proposition, the price, the buyer segment, the competition, the inventory release plan and the sales story. Launch loudly only after you know exactly what you are selling, and to whom.',
        ],
        date: '2026-10-05',
        post: post('7512851715734556672'),
      },
      {
        id: 'property-not-moving',
        q: 'Can a better pitch sell a property that is not moving?',
        lead: 'A better pitch cannot fix a property that is priced or positioned wrong.',
        body: ['Here is how I sell a property that is not moving: find out why, benchmark it, and only then build the pitch.'],
        date: '2026-12-06',
        post: post('7535335043817439232'),
      },
      {
        id: 'training-brokers',
        q: 'Can a broker sell a project they were never trained on?',
        lead: "A broker cannot confidently sell what the developer never taught them.",
        body: [
          'Product knowledge is not a one-page brochure. It is the confidence to hold ground under real buyer questions: why not the other project, what if possession is delayed.',
          { list: ['What makes the project worth choosing.', "Who it's actually built for.", 'How it compares with the competition.', 'The tough questions and how to answer them.', 'Inventory and pricing logic, so numbers are never guessed.'] },
          'If you don\'t train the channel, you are outsourcing your message and hoping someone else gets it right.',
        ],
        date: '2026-09-11',
        post: post('7504134088463904768'),
      },
      {
        id: 'channel-partners',
        q: 'Do developers treat channel partners like partners?',
        lead: "Calling someone a partner means little when they're getting poor information, slow responses and no training.",
        body: [
          'Real partnership is measurable: how quickly the developer helps the broker close, the speed of support, access to information and not just inventory, structured training, and timely payments.',
          "If a channel partner only ever receives leads and nothing else, it isn't a partnership. It's a transaction dressed up as one.",
        ],
        date: '2026-09-08',
        post: post('7503046126422556672'),
      },
      {
        id: 'crm-nobody-updates',
        q: 'If nobody updates your CRM, should you stop paying for it?',
        lead: 'If nobody updates the CRM, buying more features will not fix the behaviour.',
        body: [
          'Technology cannot create discipline that leadership has not made non-negotiable.',
          { list: ['Simplify stages and required fields first.', 'Give clear ownership for data entry.', 'Check usage weekly, not quarterly.', 'Tie data quality to management reviews.'] },
          'Stop buying software to solve a management problem.',
        ],
        date: '2026-09-19',
        post: post('7507060990736302080'),
      },
    ],
  },
]

/** Every note with its topic, in page order. */
export const ALL_NOTES = NOTE_TOPICS.flatMap((t) => t.notes.map((n) => ({ ...n, topic: t.id })))
