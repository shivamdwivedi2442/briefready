// Rule-based analyser. Every quote is an exact slice of the original request.
export const TBC = 'To be confirmed';

export const FIELDS = [
  { key: 'type', label: 'Project type', question: 'What exactly should we build (website, web app, mobile app)?' },
  { key: 'features', label: 'Features', question: 'What should visitors or users be able to do? Please list the must-have features.' },
  { key: 'pages', label: 'Pages / screens', question: 'How many pages or screens do you need, and what are they?' },
  { key: 'content', label: 'Content', question: 'Who will provide the text, images and logo, and by when?' },
  { key: 'constraints', label: 'Constraints', question: 'Are there any limits, or things we must not include?' },
  { key: 'deadline', label: 'Deadline', question: 'By which exact date do you need it?' },
  { key: 'budget', label: 'Budget', question: 'What is your budget or budget range?' },
  { key: 'design', label: 'Design', question: 'Can you share two or three examples of a design you like, and your brand colours?' },
  { key: 'responsibility', label: 'Responsibilities', question: 'Who is responsible for what, such as content, testing, domain, hosting and maintenance?' },
  { key: 'done', label: 'Definition of done', question: 'What must be working for you to accept the project as finished?' },
];

const HEDGE = /\b(maybe|might|may be|possibly|probably|if possible|optional|not sure|some kind of|something like|etc|shayad|ho sakta hai|lagta hai)\b/i;
export const NEGATION = /\b(no|without|don't|do not|must not|not required|not needed|bina|nahi|nahin)\b|बिना|नहीं|मत/i;
const num = '(?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten)';
const month = '(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*';

const RULES = {
  type: {
    yes: /\b(web ?site|web app(?:lication)?|mobile app|android app|ios app|app|landing page|portfolio|online (?:store|shop)|e-?commerce|dashboard|logo)\b|वेब ?साइट|वेबसाइट|वेब ?ऐप|मोबाइल ?ऐप|लैंडिंग पेज|पोर्टफोलियो|डैशबोर्ड|लोगो/i,
  },
  pages: {
    yes: new RegExp(`\\b${num}[- ]pages?\\b|\\b(?:home|about|contact|services|pricing|product) page\\b|\\b${num}\\s*पेज\\b|(?:होम|अबाउट|कॉन्टैक्ट|सर्विस|प्राइसिंग|प्रोडक्ट) ?(?:page|पेज)`, 'i'),
    vague: /\b(?:few|some|several|multiple|many|kuch|kai)\s*(?:pages?|पेज)\b/i,
  },
  features: {
    yes: /\b(log ?in|sign ?up|payments?|checkout|cart|contact form|bookings?|search|admin panel|gallery|chat|whatsapp|blog|newsletter|notifications?)\b|लॉगिन|लॉग ?इन|साइन ?अप|पेमेंट|भुगतान|चेकआउट|कार्ट|संपर्क फॉर्म|बुकिंग|सर्च|गैलरी|चैट|व्हाट्सएप|ब्लॉग|न्यूज़लेटर|नोटिफिकेशन/i,
  },
  content: {
    yes: /\b(we|i|client|they|you)\s+(?:will|can)\s+(?:provide|send|share|give|write|supply)\b.*\b(content|text|photos?|images?|logo)\b|\b(content|photos|images|logo) (?:is|are) ready\b|\b(?:hum|ham|main|mai|client)\s+(?:photo|photos|image|images|content|text|logo|likhai)\s+(?:denge|dega|deni|de|bhejenge|bhej|share)\b|(?:हम|मैं).*(?:फोटो|तस्वीर|कंटेंट|टेक्स्ट|लोगो).*(?:देंगे|देगा|भेजेंगे|शेयर)/i,
    vague: /\b(content|photos?|images?|logo|copywriting)\b|कंटेंट|फोटो|तस्वीर|लोगो/i,
  },
  constraints: { yes: new RegExp(`${NEGATION.source}|\\bmust (?:use|work)\\b`, 'i') },
  deadline: {
    yes: new RegExp(`\\b(?:in|within)\\s+${num}\\s+(?:days?|weeks?|months?)\\b|\\b${num}\\s*(?:din|days?|hafte|hafta|weeks?|mahine|mahina|months?)(?:\\s*(?:me|mein|ke andar|tak|में|तक))?(?![a-z])|\\b(?:by|before|on)\\s+(?:\\d{1,2}(?:st|nd|rd|th)?\\s+${month}|${month}\\s+\\d{1,2}(?:st|nd|rd|th)?|\\d{1,2}[/-]\\d{1,2}(?:[/-]\\d{2,4})?)(?!\\w)`, 'i'),
    vague: /\b(asap|quickly|quick|soon|urgent(?:ly)?|fast|next week|this week|next month|jaldi|jald|turant|fatafat|agle hafte|agli mahine)\b|जल्दी|तुरंत/i,
  },
  budget: {
    yes: /(?:₹|\$|\brs\.?|\binr|\busd)\s?\d[\d,]*(?:\s?(?:k\b|lakh\b))?|\bbudget\s*(?:is|of|:)?\s?\d[\d,]*(?:\s?(?:k\b|lakh\b))?|\b\d[\d,]*\s*(?:rupees?|rupaye|rs)\b/i,
    vague: /\b(cheap|affordable|low[- ]cost|low budget|small budget|budget|sasta|sasti|kam budget)\b/i,
  },
  design: {
    yes: /\b(?:blue|red|green|black|white|yellow|purple|orange|pink)\b|https?:\/\/\S+|लाल|नील[ाी]|हर[ाी]|काल[ाी]|सफेद|सफ़ेद|पील[ाी]|बैंगनी|नारंगी|गुलाबी/i,
    vague: /\b(modern|simple|clean|attractive|nice|professional|cool|beautiful|premium|good[- ]looking|user[- ]friendly|best|sundar|acha|achha|accha|badhiya|mast|shandaar)\b|सुंदर|अच्छा|बढ़िया|मस्त|शानदार/i,
  },
  responsibility: {
    yes: /\b(we|i|client|they|you|our team)\s+(?:will|shall|can|must|already|ha(?:ve|s) to|needs? to)\b|\b(?:hum|ham|main|mai|aap|client)\b.*\b(?:karenge|karega|karunga|karen|denge|dega|dekhenge|sambhalenge|bhejenge)\b|(?:हम|मैं|आप).*(?:करेंगे|करेगा|देंगे|देगा|देखेंगे|संभालेंगे|भेजेंगे)/i,
    vague: /\b(hosting|domain|maintenance)\b/i,
  },
  done: {
    yes: /\b(done when|complete when|finished when|acceptance criteria|success means|sign[- ]off)\b|\bkab\b.*\b(?:complete|done|khatam|tayyar)\b|(?:कब|कैसे पता).*(?:complete|done|खत्म|तैयार|पता चलेगा)/i,
  },
};

// Split on sentence marks and commas, but not inside numbers (50,000) or URLs.
export function clauses(text) {
  return text.split(/\n|;|[.!?](?=\s|$)|,(?!\d)|\bbut\b/i).map((c) => c.trim()).filter(Boolean);
}

export function analyze(text) {
  const points = [];
  const add = (field, status, quote) =>
    points.push({ id: `${field}-${points.length}`, field, status, quote, value: status === 'confirmed' ? quote : TBC });

  for (const { key } of FIELDS) {
    const rule = RULES[key];
    let found = false;
    for (const clause of clauses(text)) {
      if (key === 'features' && NEGATION.test(clause)) continue;
      const yes = rule.yes && clause.match(rule.yes);
      const vague = rule.vague && clause.match(rule.vague);
      if (!yes && !vague) continue;
      found = true;
      if (yes) {
        // Keep the whole clause for features so that "no payments" stays a "no".
        const quote = ['features', 'constraints', 'content', 'responsibility', 'done'].includes(key) ? clause : yes[0];
        add(key, HEDGE.test(clause) ? 'unclear' : 'confirmed', quote);
      } else {
        add(key, 'unclear', ['content', 'responsibility'].includes(key) ? clause : vague[0]);
      }
    }
    if (!found) add(key, 'missing', '');
  }
  return addVague(text, points);
}

const VAGUE_WORDS = {
  design: /\b(modern|simple|clean|attractive|nice|professional|cool|beautiful|premium|good[- ]looking|user[- ]friendly|best|sundar|acha|achha|accha|badhiya|mast|shandaar)\b|सुंदर|अच्छा|बढ़िया|मस्त|शानदार/gi,
  deadline: /\b(asap|quickly|quick|soon|urgent(?:ly)?|fast(?![- ]load)|next week|this week|next month|jaldi|jald|turant|fatafat|agle hafte|agli mahine)\b|जल्दी|तुरंत/gi,
};

// Every vague word is flagged, even if the same field also has a clear detail.
export function addVague(text, points) {
  let out = [...points];
  for (const [field, pattern] of Object.entries(VAGUE_WORDS)) {
    for (const [word] of text.matchAll(pattern)) {
      if (out.some((p) => p.field === field && p.status === 'unclear' && p.quote.toLowerCase().includes(word.toLowerCase()))) continue;
      out = out.filter((p) => !(p.field === field && p.status === 'missing'));
      out.push({ id: `${field}-vague-${out.length}-${word}`, field, status: 'unclear', quote: word, value: TBC });
    }
  }
  return out;
}

const PRIORITY = ['type', 'features', 'deadline', 'pages', 'content', 'budget', 'done', 'design', 'responsibility', 'constraints'];

// Vague statements first, then the most important missing decisions.
export const byPriority = (a, b) =>
  (a.status === 'unclear' ? 0 : 1) - (b.status === 'unclear' ? 0 : 1) || PRIORITY.indexOf(a.field) - PRIORITY.indexOf(b.field);

export const fieldOf = (key) => FIELDS.find((f) => f.key === key);

export function questionFor(point) {
  const base = fieldOf(point.field).question;
  return point.status === 'unclear' && point.quote ? `You mentioned "${point.quote}". ${base}` : base;
}

export const isSettled = (p) => p.status === 'confirmed' && p.value.trim() && p.value !== TBC;

export function briefText(points, checklist, questions) {
  const lines = ['PROJECT BRIEF', ''];
  for (const f of FIELDS) {
    const rows = points.filter((p) => p.field === f.key);
    lines.push(`${f.label}:`);
    rows.forEach((p) => lines.push(`  - ${isSettled(p) ? p.value : TBC} [${p.status}]${p.quote ? ` (request: "${p.quote}")` : ''}`));
  }
  lines.push('', 'DELIVERABLES CHECKLIST');
  lines.push(...(checklist.length ? checklist.map((c) => `  [ ] ${c}`) : [`  ${TBC}`]));
  lines.push('', 'QUESTIONS FOR THE CLIENT');
  lines.push(...questions.map((q, i) => `  ${i + 1}. ${q}`));
  return lines.join('\n');
}
