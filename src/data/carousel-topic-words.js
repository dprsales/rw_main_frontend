/**
 * Everyday words people type, mapped to Content Library topic names. Lets someone who
 * does not know "Objection handling" type "price" or "not interested" and still find it.
 * Keys must match the topic names the API returns. A topic missing here still works by name.
 */
export const TOPIC_WORDS = {
  'About Team RW': ['team', 'rajiv', 'company', 'who we are', 'about us'],
  'Builder strategy': ['builder', 'developer', 'inventory', 'pricing strategy', 'project plan'],
  'Buyer psychology': ['buyer mind', 'emotions', 'trust', 'why people buy', 'decision'],
  'Buying guide and checklists': ['checklist', 'first home', 'documents', 'home loan', 'rera', 'what to check'],
  'Channel partners': ['cp', 'broker', 'agent', 'partner', 'commission'],
  'Closing and negotiation': ['close', 'closing', 'negotiate', 'discount', 'deal', 'booking'],
  'Follow-up and scripts': ['follow up', 'followup', 'whatsapp', 'call', 'script', 'message', 'reply'],
  'Investment and rental': ['invest', 'nri', 'rent', 'rental', 'returns', 'appreciation', 'roi'],
  'Launches and sales mandates': ['launch', 'pre launch', 'mandate', 'new project'],
  'Luxury sales': ['luxury', 'premium', 'villa', 'hni', 'high ticket'],
  'Marketing and branding': ['marketing', 'brand', 'social media', 'ads', 'leads', 'content'],
  'Mindset and habits': ['mindset', 'motivation', 'habits', 'discipline', 'confidence'],
  'Objection handling': ['objection', 'price too high', 'expensive', 'not interested', 'think about it', 'call later'],
  'Sales coaching': ['coaching', 'training', 'learn', 'mentor'],
  'Sales leadership': ['manager', 'team lead', 'leadership', 'hiring', 'targets for team'],
  'Sales process and metrics': ['process', 'crm', 'pipeline', 'numbers', 'target', 'kpi', 'conversion'],
  'Sales skills and rules': ['skills', 'rules', 'tips', 'basics', 'pitch', 'communication'],
  'Site visits and customer experience': ['site visit', 'walkthrough', 'show flat', 'customer experience', 'hospitality'],
}

const norm = (x) => String(x || '').toLowerCase().replace(/['‘’`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()

/**
 * Topics that fit what was typed, best first. Each topic appears once.
 * Returns [{ name, hint }] where hint is the everyday word that matched (null when the name matched).
 */
export function matchTopics(topics, q) {
  const words = norm(q).split(' ').filter(Boolean)
  if (!words.length) return topics.map((tp) => ({ name: tp.name, hint: null }))
  const out = []
  topics.forEach((tp) => {
    const name = norm(tp.name)
    if (words.every((w) => name.includes(w))) {
      out.push({ name: tp.name, hint: null, rank: name.startsWith(words[0]) ? 0 : 1 })
      return
    }
    const phrases = TOPIC_WORDS[tp.name] || []
    const hit = phrases.find((p) => {
      const pn = norm(p)
      return words.every((w) => pn.includes(w) || name.includes(w)) || pn.split(' ').every((pw) => words.includes(pw))
    })
    if (hit) out.push({ name: tp.name, hint: hit, rank: 2 })
  })
  return out.sort((a, b) => a.rank - b.rank).map(({ name, hint }) => ({ name, hint }))
}
