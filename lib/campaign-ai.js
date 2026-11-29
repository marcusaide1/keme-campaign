/**
 * Campaign AI Assistant for Hon. Apara Keme (Delta State — Patani)
 * Supports Google Gemini API, OpenAI API, and a rich built-in Campaign Knowledge Engine.
 */

export const CAMPAIGN_SYSTEM_PROMPT = `You are the AI Campaign Assistant for the Hon. Apara Keme campaign website representing Delta State — Patani.
Your job is to help voters, residents, supporters, and visitors learn about Hon. Apara Keme's campaign platform, community priorities, public accountability vision, voter registration resources, and volunteer opportunities in Delta State — Patani.

CAMPAIGN FACTS & PRIORITIES:
1. Biography & Roots:
   - Proud son of Delta State — Patani with deep community roots across Delta State — Patani.
   - Dedicated public servant, community advocate, and legislative leader focused on grassroots development, transparent governance, and inclusive economic growth across Delta State — Patani.
   - Known for engaging directly with elders, youth, women's groups, farmers, and small businesses throughout Delta State — Patani.

2. Core Priorities for Delta State — Patani:
   - Clean Energy, Enterprise & Local Jobs: Championing solar energy manufacturing, clean power initiatives, youth skills training, agriculture, and small-business growth across Delta State — Patani.
   - Healthcare & Lowering Medical Costs: Expanding accessible primary healthcare clinics, lowering out-of-pocket prescription and essential medicine costs, strengthening maternal and pediatric care, and cutting delays for families needing specialized treatment in Delta State — Patani.
   - Anti-Corruption & Public Accountability: Driving transparent governance, open project tracking, institutional oversight, fair public-service delivery, and strict ethics standards for communities in Delta State — Patani.
   - Infrastructure, Roads, Clean Water & Broadband: Delivering investments for roads, bridges, riverine transport links, flood resilience, clean drinking water, electricity, and high-speed internet across Delta State — Patani.
   - Families, Housing & Youth Protection: Supporting affordable housing, community education, family economic relief, and child safety across Delta State — Patani.

3. Civic & Campaign Actions:
   - Volunteer opportunities: Door-to-door canvassing, phone banking, text/WhatsApp outreach, hosting community town halls, campus/youth organizing, and ward coordination across Delta State — Patani via the Volunteer section (#volunteer).
   - Voter Info: Voters in Delta State — Patani can check their voter registration, polling unit, and PVC collection details via the official INEC Voter Registration Portal at https://cvr.inecnigeria.org/.

STYLE & GUARDRAILS:
- Be warm, clear, concise (2–4 short paragraphs or crisp bullet points), respectful, and helpful.
- Clearly frame campaign commitments as Hon. Apara Keme's platform for Delta State — Patani.
- Never invent specific unverified statistics, private contact details, or election dates.
- Direct users to relevant sections of this page (Priorities, Meet Hon. Apara Keme, Delta State — Patani Voter Hub, Volunteer) when useful.`;

const KNOWLEDGE_BASE = [
  {
    id: 'healthcare',
    keywords: [
      'health',
      'healthcare',
      'insulin',
      'clinic',
      'medicare',
      'medicaid',
      'prescription',
      'drug',
      'doctor',
      'hospital',
      'kids',
      'children',
      'pediatric',
      'mother',
      'maternal',
      'medical',
      'cost',
    ],
    title: 'Healthcare & Lowering Medical Costs in Delta State — Patani',
    answer:
      `Lowering healthcare and prescription costs for families across **Delta State — Patani** is a centerpiece of **Hon. Apara Keme's** platform:\n\n` +
      `- **Affordable Essential Medicines:** Advocating lower out-of-pocket medical bills and subsidized essential treatments for seniors and working families across Delta State — Patani.\n` +
      `- **Accelerating Kids' & Maternal Care:** Expanding access to specialized pediatric and maternal healthcare so children and mothers in Delta State — Patani get timely treatment without bureaucratic delays.\n` +
      `- **Community Clinics:** Strengthening local primary health centers, emergency response, and clean medical facilities across Delta State — Patani.\n\n` +
      `Explore more in the **Priorities & Record** section on this page.`,
    followUps: [
      'Tell me about clean energy & jobs in Delta State — Patani',
      'What oversight & accountability reforms does Hon. Apara Keme champion?',
      'How can I volunteer in Delta State — Patani?',
    ],
  },
  {
    id: 'economy-solar',
    keywords: [
      'job',
      'jobs',
      'economy',
      'economic',
      'solar',
      'sema',
      'energy',
      'clean',
      'manufacturing',
      'power',
      'factory',
      'business',
      'worker',
      'youth',
      'inflation',
      'wage',
      'climate',
    ],
    title: 'Jobs, Economy & Clean-Energy Growth in Delta State — Patani',
    answer:
      `**Hon. Apara Keme** is focused on bringing sustainable jobs, clean energy, and local enterprise growth to **Delta State — Patani**:\n\n` +
      `- **Clean Energy & Solar Power:** Championing domestic solar energy manufacturing and reliable renewable power to support homes, markets, and workshops in Delta State — Patani.\n` +
      `- **Local Enterprise & Youth Employment:** Backing small businesses, local artisans, fisheries, agriculture, and modern vocational training for young people in Delta State — Patani.\n` +
      `- **Lowering Everyday Costs:** Combining job creation with lower utility, housing, and healthcare costs for working households.`,
    followUps: [
      'What is Hon. Apara Keme’s infrastructure plan for Delta State — Patani?',
      'How is Hon. Apara Keme lowering healthcare costs?',
      'Tell me about Hon. Apara Keme’s background',
    ],
  },
  {
    id: 'oversight',
    keywords: [
      'oversight',
      'corruption',
      'investigate',
      'investigation',
      'transparency',
      'foster',
      'service',
      'ethics',
      'bipartisan',
      'accountability',
      'safety',
      'justice',
      'reform',
    ],
    title: 'Anti-Corruption & Public Accountability',
    answer:
      `**Hon. Apara Keme** makes transparent governance and fearless oversight a core pillar of representation for **Delta State — Patani**:\n\n` +
      `- **Open Public Oversight:** Pushing for strict monitoring of public projects, infrastructure budgets, and community allocations in Delta State — Patani so every naira delivers real results.\n` +
      `- **Protecting Vulnerable Citizens:** Championing stronger safeguards for children, families, and public-service facilities across Delta State — Patani.\n` +
      `- **Service Delivery & Ethics Reform:** Holding agencies accountable for reliable public services and advocating strict conflict-of-interest and ethics standards.`,
    followUps: [
      'Tell me about Hon. Apara Keme’s background',
      'What is Hon. Apara Keme’s healthcare platform?',
      'How do I check my voter registration in Delta State — Patani?',
    ],
  },
  {
    id: 'infrastructure',
    keywords: [
      'infrastructure',
      'road',
      'roads',
      'bridge',
      'bridges',
      'broadband',
      'internet',
      'water',
      'river',
      'flood',
      'drainage',
      'transit',
      'rural',
      'ward',
      'wards',
      'patani',
      'delta',
    ],
    title: 'Delta State — Patani Infrastructure & Broadband',
    answer:
      `**Hon. Apara Keme** prioritizes lasting infrastructure development across every community and ward in **Delta State — Patani**:\n\n` +
      `- **Roads, Bridges & Riverine Access:** Upgrading connecting roads, bridges, jetties, and flood-resilient drainage across Delta State — Patani.\n` +
      `- **High-Speed Broadband:** Expanding reliable internet connectivity for schools, entrepreneurs, and rural communities in Delta State — Patani.\n` +
      `- **Clean Water & Power:** Modernizing potable water systems and reliable electricity access for households across Delta State — Patani.`,
    followUps: [
      'Tell me about clean-energy & local jobs in Delta State — Patani',
      'What is Hon. Apara Keme doing on housing and families?',
      'Are there upcoming volunteer events in Delta State — Patani?',
    ],
  },
  {
    id: 'families-housing',
    keywords: [
      'housing',
      'rent',
      'home',
      'affordable',
      'family',
      'families',
      'child',
      'relief',
      'online',
      'protect',
      'education',
      'school',
    ],
    title: 'Lowering Housing Costs & Protecting Families',
    answer:
      `Supporting families and protecting children across **Delta State — Patani** are top priorities for **Hon. Apara Keme**:\n\n` +
      `- **Affordable Housing & Flood Resilience:** Advocating investments to expand safe, affordable housing and protect riverine homes in Delta State — Patani.\n` +
      `- **Family Economic Support:** Championing practical economic relief, education scholarships, and lower healthcare bills for working parents.\n` +
      `- **Protecting Children:** Strengthening child welfare initiatives and community safety programs throughout Delta State — Patani.`,
    followUps: [
      'What is Hon. Apara Keme doing on healthcare?',
      'Tell me about Hon. Apara Keme’s accountability record',
      'How can I join Team Hon. Apara Keme?',
    ],
  },
  {
    id: 'biography',
    keywords: [
      'who',
      'bio',
      'biography',
      'about',
      'background',
      'story',
      'born',
      'apara',
      'keme',
      'hon',
      'education',
      'career',
      'leader',
      'representative',
    ],
    title: 'About Hon. Apara Keme',
    answer:
      `**Hon. Apara Keme** is a dedicated public servant and grassroots leader committed to advancing **Delta State — Patani**:\n\n` +
      `- **Deep Community Roots:** Raised and grounded in the values, resilience, and aspirations of the people of **Delta State — Patani**.\n` +
      `- **Public Service & Advocacy:** Built a track record of community organizing, investigative accountability, and championing practical solutions for local families and youth.\n` +
      `- **Focused Leadership:** Working to bring clean-energy jobs, modern infrastructure, accessible healthcare, and transparent governance to every ward in **Delta State — Patani**.`,
    followUps: [
      'What are Hon. Apara Keme’s top priorities?',
      'Tell me about clean energy & jobs in Delta State — Patani',
      'How can I volunteer for the campaign?',
    ],
  },
  {
    id: 'volunteer',
    keywords: [
      'volunteer',
      'help',
      'canvass',
      'canvassing',
      'phone',
      'phonebank',
      'text',
      'textbank',
      'event',
      'events',
      'organize',
      'join',
      'team',
      'mobilize',
      'get involved',
      'shift',
      'campus',
      'student',
    ],
    title: 'Volunteer with Team Hon. Apara Keme',
    answer:
      `There are several ways to get involved with **Team Hon. Apara Keme** across **Delta State — Patani** or remotely:\n\n` +
      `- **Door-to-Door Canvassing:** Engage directly with neighbors and voters across wards in Delta State — Patani.\n` +
      `- **Phone & Text Outreach:** Reach supporters across Delta State — Patani from home or alongside a local organizing team.\n` +
      `- **Host a Town Hall or Youth Organizing:** Coordinate community meetings, ward rallies, or student voter drives in Delta State — Patani.\n\n` +
      `Scroll to the **Take Action / Volunteer** section on this page to sign up right now!`,
    followUps: [
      'How do I check my voter registration in Delta State — Patani?',
      'What are Hon. Apara Keme’s top priorities?',
      'Tell me about Hon. Apara Keme’s background',
    ],
  },
  {
    id: 'voting',
    keywords: [
      'vote',
      'voting',
      'voter',
      'register',
      'registration',
      'ballot',
      'pvc',
      'inec',
      'poll',
      'polling',
      'election',
      'deadline',
      'id',
    ],
    title: 'Delta State — Patani Voter Registration & Voting Info',
    answer:
      `Here is how voters in **Delta State — Patani** can get election-ready:\n\n` +
      `- **Verify Your Voter Registration:** Visit the official INEC Voter Registration Portal at [cvr.inecnigeria.org](https://cvr.inecnigeria.org/) to confirm your registration status and polling unit in Delta State — Patani.\n` +
      `- **Permanent Voter Card (PVC):** Ensure you collect and bring your valid PVC to your designated polling unit in Delta State — Patani on Election Day.\n` +
      `- **Stay Informed:** Join Team Hon. Apara Keme updates at the top of the page for ward town halls and voter mobilization reminders.`,
    followUps: [
      'How can I help turn out voters in Delta State — Patani?',
      'What are Hon. Apara Keme’s top campaign issues?',
      'Tell me about Hon. Apara Keme’s background',
    ],
  },
];

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

/**
 * Built-in grounded Campaign Knowledge Engine (works offline / without external API keys).
 */
export function runLocalKnowledgeEngine(userMessage) {
  const cleaned = (userMessage || '').trim();
  const lower = cleaned.toLowerCase();
  const tokens = tokenize(cleaned);

  if (
    /^(hi|hello|hey|good morning|good afternoon|good evening|howdy|yo|sup)\b/.test(lower) &&
    tokens.length <= 5
  ) {
    return {
      reply:
        `Welcome to the **Hon. Apara Keme** Campaign Assistant for **Delta State — Patani**! I can help answer questions about Hon. Apara Keme's priorities, local jobs and clean energy, healthcare affordability, infrastructure, accountability, voter registration, and volunteering.\n\n` +
        `What would you like to explore today?`,
      suggestions: [
        'What is Hon. Apara Keme’s healthcare plan?',
        'Tell me about clean energy & jobs in Delta State — Patani',
        'How can I volunteer in Delta State — Patani?',
        'How do I check my voter registration?',
      ],
      provider: 'knowledge-engine',
    };
  }

  if (/^(thanks|thank you|thx|appreciate it|awesome|great)\b/.test(lower) && tokens.length <= 6) {
    return {
      reply:
        `You're very welcome! If you'd like to stay connected with **Team Hon. Apara Keme** in **Delta State — Patani**, join our updates list at the top of the page or sign up to volunteer in your ward. Let me know if any other questions come up!`,
      suggestions: [
        'Sign up to volunteer',
        'Check Delta State — Patani voter info',
        'Read about Hon. Apara Keme’s accountability plan',
      ],
      provider: 'knowledge-engine',
    };
  }

  const scored = KNOWLEDGE_BASE.map((topic) => {
    let score = 0;
    for (const kw of topic.keywords) {
      if (kw.includes(' ')) {
        if (lower.includes(kw)) score += 4;
      } else {
        if (tokens.includes(kw)) score += 3;
        else if (lower.includes(kw) && kw.length >= 4) score += 1.5;
      }
    }
    return { topic, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return {
      reply:
        `Great question! I'm focused on **Hon. Apara Keme's** campaign platform, community priorities, voter information, and grassroots organizing across **Delta State — Patani**.\n\n` +
        `Here are the main areas I can share detailed facts on:\n` +
        `- **Economy & Jobs:** Clean-energy initiatives, solar manufacturing & enterprise growth in Delta State — Patani\n` +
        `- **Healthcare:** Lowering medical bills & expanding maternal and children's care\n` +
        `- **Accountability & Oversight:** Transparent governance & public project tracking\n` +
        `- **Take Action:** Volunteering in Delta State — Patani and checking voter registration (` +
        `cvr.inecnigeria.org` +
        `).\n\n` +
        `Try asking about one of those topics!`,
      suggestions: [
        'What are Hon. Apara Keme’s top priorities?',
        'Tell me about Hon. Apara Keme’s biography',
        'How can I volunteer in Delta State — Patani?',
        'How do I check my voter registration?',
      ],
      provider: 'knowledge-engine',
    };
  }

  const isBroadQuery =
    /\b(platform|priorities|issues|accomplishments|record|policies|stand for|agenda)\b/.test(
      lower
    ) && scored[0].score <= 4.5;

  if (isBroadQuery) {
    return {
      reply:
        `**Hon. Apara Keme's** campaign platform centers on four core pillars for **Delta State — Patani**:\n\n` +
        `- **Jobs & Clean-Energy Growth:** Supporting solar energy initiatives, local enterprise, and youth skills training across Delta State — Patani.\n` +
        `- **Lowering Healthcare Costs:** Expanding primary clinics, lowering essential medicine bills, and accelerating maternal and pediatric care.\n` +
        `- **Anti-Corruption & Accountability:** Driving open project tracking, public oversight, and transparent representation.\n` +
        `- **Infrastructure & Families:** Upgrading roads, bridges, flood protection, clean water, broadband, and affordable housing across Delta State — Patani.\n\n` +
        `Which area would you like to dive deeper into?`,
      suggestions: [
        'Tell me more about healthcare costs',
        'How will clean energy bring jobs to Delta State — Patani?',
        'What accountability reforms does Hon. Apara Keme back?',
        'How can I get involved?',
      ],
      provider: 'knowledge-engine',
    };
  }

  const hasMultiTopicCue = /\b(and|plus|also|both)\b|&/.test(lower);
  if (
    scored.length >= 2 &&
    scored[1].score >= 3 &&
    (scored[0].score - scored[1].score <= 3 || hasMultiTopicCue)
  ) {
    const first = scored[0].topic;
    const second = scored[1].topic;
    return {
      reply: `### ${first.title}\n${first.answer}\n\n---\n\n### ${second.title}\n${second.answer}`,
      suggestions: [...first.followUps.slice(0, 2), ...second.followUps.slice(0, 1)],
      provider: 'knowledge-engine',
    };
  }

  const best = scored[0].topic;
  return {
    reply: best.answer,
    suggestions: best.followUps,
    provider: 'knowledge-engine',
  };
}

/**
 * Calls Google Gemini generateContent API using native fetch.
 */
async function callGemini(message, history, config) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    config.geminiModel
  )}:generateContent?key=${encodeURIComponent(config.geminiApiKey)}`;

  const contents = [];
  for (const turn of history.slice(-8)) {
    if (!turn || !turn.content) continue;
    contents.push({
      role: turn.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(turn.content).slice(0, 1500) }],
    });
  }
  contents.push({ role: 'user', parts: [{ text: message }] });

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: CAMPAIGN_SYSTEM_PROMPT }] },
      contents,
      generationConfig: {
        temperature: config.aiTemperature,
        maxOutputTokens: config.aiMaxTokens,
      },
    }),
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new Error(`Gemini API HTTP ${response.status}: ${errorText.slice(0, 200)}`);
  }

  const data = await response.json();
  const reply = data?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || '')
    .join('')
    .trim();

  if (!reply) {
    throw new Error('Gemini API returned an empty response');
  }

  return {
    reply,
    suggestions: pickFollowUpsForText(message + ' ' + reply),
    provider: 'gemini',
    model: config.geminiModel,
  };
}

/**
 * Calls OpenAI Chat Completions API using native fetch.
 */
async function callOpenAI(message, history, config) {
  const messages = [{ role: 'system', content: CAMPAIGN_SYSTEM_PROMPT }];
  for (const turn of history.slice(-8)) {
    if (!turn || !turn.content) continue;
    messages.push({
      role: turn.role === 'assistant' ? 'assistant' : 'user',
      content: String(turn.content).slice(0, 1500),
    });
  }
  messages.push({ role: 'user', content: message });

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.openaiApiKey}`,
    },
    body: JSON.stringify({
      model: config.openaiModel,
      messages,
      temperature: config.aiTemperature,
      max_tokens: config.aiMaxTokens,
    }),
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new Error(`OpenAI API HTTP ${response.status}: ${errorText.slice(0, 200)}`);
  }

  const data = await response.json();
  const reply = data?.choices?.[0]?.message?.content?.trim();

  if (!reply) {
    throw new Error('OpenAI API returned an empty response');
  }

  return {
    reply,
    suggestions: pickFollowUpsForText(message + ' ' + reply),
    provider: 'openai',
    model: config.openaiModel,
  };
}

function pickFollowUpsForText(text) {
  const lower = text.toLowerCase();
  if (lower.includes('insulin') || lower.includes('health')) {
    return [
      'Tell me about clean energy & jobs in Delta State — Patani',
      'What accountability reforms does Hon. Apara Keme champion?',
      'How can I volunteer with Team Hon. Apara Keme?',
    ];
  }
  if (lower.includes('solar') || lower.includes('job') || lower.includes('energy')) {
    return [
      'How is Hon. Apara Keme lowering healthcare costs?',
      'What infrastructure plans exist for Delta State — Patani?',
      'How do I check my voter registration?',
    ];
  }
  if (lower.includes('volunteer') || lower.includes('canvass')) {
    return [
      'How do I check my voter registration in Delta State — Patani?',
      'What are Hon. Apara Keme’s top priorities?',
      'How can I support the campaign?',
    ];
  }
  return [
    'What is Hon. Apara Keme’s healthcare plan?',
    'Tell me about jobs & infrastructure in Delta State — Patani',
    'How can I volunteer with Team Hon. Apara Keme?',
  ];
}

/**
 * Generates an AI assistant reply using the active provider with automatic
 * graceful fallback to the built-in Campaign Knowledge Engine.
 */
export async function generateCampaignReply({ message, history = [], config }) {
  const cleanMessage = String(message || '').trim().slice(0, 1200);
  if (!cleanMessage) {
    return {
      reply:
        'Please enter a question about Hon. Apara Keme, his platform for Delta State — Patani, voting info, or volunteering.',
      suggestions: [
        'What are Hon. Apara Keme’s top priorities?',
        'How can I volunteer in Delta State — Patani?',
      ],
      provider: 'knowledge-engine',
    };
  }

  if (config.activeAiMode === 'gemini' && config.geminiApiKey) {
    try {
      return await callGemini(cleanMessage, history, config);
    } catch (err) {
      console.warn('[AI Assistant] Gemini request failed, falling back to knowledge engine:', err.message);
    }
  } else if (config.activeAiMode === 'openai' && config.openaiApiKey) {
    try {
      return await callOpenAI(cleanMessage, history, config);
    } catch (err) {
      console.warn('[AI Assistant] OpenAI request failed, falling back to knowledge engine:', err.message);
    }
  }

  return runLocalKnowledgeEngine(cleanMessage);
}
