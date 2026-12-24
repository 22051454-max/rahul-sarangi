import { awards, brands, family, jobs, roles, LINKEDIN_URL, YOUTUBE_URL } from "./content";

export type ChatMessage = { role: "user" | "assistant"; content: string };
export type ChatLink = { label: string; href: string };
export type ChatReply = { reply: string; link?: ChatLink };

export const MAX_MESSAGE_LENGTH = 500;

export const greeting =
  "Hi! I'm the assistant for this website, not Rahul himself. Ask me about his career, awards, current work or how to reach him.";

export const suggestions = [
  "What does Rahul do now?",
  "Tell me about the Emmy nomination",
  "Where has he worked?",
  "How can I contact him?",
];

const linkedin: ChatLink = { label: "Message on LinkedIn ↗", href: LINKEDIN_URL };

/* ------------------------------------------------------------------ *
 * Built-in answers: used when no AI key is set, or if the AI call fails
 * ------------------------------------------------------------------ */

type Topic = { keywords: string[]; answer: ChatReply };

const jobLine = (j: (typeof jobs)[number]) => `${j.title}, ${j.company} (${j.period})`;

// Extra names people may type for a company listed in `jobs`
const companyAliases: Record<string, string[]> = {
  "Disney+ Hotstar": ["hotstar", "disney"],
  "MX Player": ["mx player", "mxplayer", "mx"],
  "The Viral Fever": ["tvf", "viral fever"],
  "Greymatter Entertainment": ["greymatter", "grey matter"],
  "Colors TV": ["colors", "colours"],
  "MTV Asia": ["mtv"],
  Mugafi: ["mugafi"],
};

const topics: Topic[] = [
  {
    keywords: ["party", "bjp", "congress", "jmm", "election", "vote", "manifesto", "constituency", "mla", "mp", "policy", "opinion", "stand on"],
    answer: {
      reply:
        "This website says Rahul is focused on politics and social entrepreneurship in East Singhbhum, Jharkhand, but it doesn't cover party affiliation, elections or policy positions. It's best to ask him directly.",
      link: linkedin,
    },
  },
  {
    keywords: ["contact", "email", "phone", "number", "reach", "message", "call", "connect", "linkedin", "meet", "appointment", "hire", "invite", "speaking", "book"],
    answer: {
      reply:
        "The best way to reach Rahul right now is LinkedIn. You can get in touch about public matters in East Singhbhum, media and content consulting, speaking, or investment.",
      link: linkedin,
    },
  },
  {
    keywords: ["emmy", "emmys", "nominated", "nomination"],
    answer: {
      reply:
        "In November 2019 Rahul was nominated for the Emmy Awards, Best Unscripted. He was the first Indian to be nominated in the Unscripted category.",
      link: { label: "See his awards", href: "#awards" },
    },
  },
  {
    keywords: ["award", "awards", "honour", "honours", "honor", "honors", "recognition", "achievement", "achievements", "won", "win", "prize"],
    answer: {
      reply: `Along with an Emmy nomination in 2019, his honours include:\n${awards.map((a) => `• ${a.title} (${a.detail})`).join("\n")}`,
      link: { label: "See his awards", href: "#awards" },
    },
  },
  {
    keywords: ["now", "current", "currently", "today", "present", "these days", "doing", "focus", "politician", "politics", "social"],
    answer: {
      reply: `Rahul's current focus:\n${roles.map((r) => `• ${r.title} (${r.label})`).join("\n")}`,
      link: { label: "See current focus", href: "#now" },
    },
  },
  {
    keywords: ["invest", "investor", "investing", "investment", "investments", "angel", "startup", "startups", "founder", "founders", "funding", "venture", "vc", "lp", "pitch"],
    answer: {
      reply:
        "Rahul is an active angel investor and a limited partner in a venture capital fund, backing early stage founders. For investment conversations, LinkedIn is the best route.",
      link: linkedin,
    },
  },
  {
    keywords: ["consulting", "consultant", "consult", "advice", "advisory", "growth"],
    answer: {
      reply:
        "He consults on growth, revenue and content strategy, including for Mugafi since January 2025, and does independent media consulting for content businesses.",
      link: linkedin,
    },
  },
  {
    keywords: ["career", "experience", "work", "worked", "works", "job", "jobs", "companies", "company", "resume", "cv", "history", "roles"],
    answer: {
      reply: `Rahul's career, most recent first:\n${jobs.map((j) => `• ${jobLine(j)}`).join("\n")}`,
      link: { label: "See full experience", href: "#experience" },
    },
  },
  {
    keywords: ["show", "shows", "produced", "programme", "programs", "idol", "kbc", "got talent", "amazing race", "ipl", "cricket", "sports", "formats"],
    answer: {
      reply:
        "As a freelance creative director he worked on Indian Idol, KBC, Got Talent, Fame Academy and Amazing Race, plus LIVE sports including Cricket World Cup 2011 and IPL. At Greymatter he created two large format IPs licensed in more than 10 countries.",
      link: { label: "See full experience", href: "#experience" },
    },
  },
  {
    keywords: ["study", "studied", "education", "school", "college", "degree", "university", "qualification", "loyola", "xavier", "xaviers"],
    answer: {
      reply:
        "He studied at Loyola School, Jamshedpur, then earned a Bachelor's degree with honours in Economics from St. Xavier's College (2001 to 2003).",
      link: { label: "See his roots", href: "#roots" },
    },
  },
  {
    keywords: ["family", "father", "uncle", "cousin", "grandfather", "relative", "relatives", "kunal", "dinesh", "dijen", "kunnu", "parents"],
    answer: {
      reply: `Rahul comes from a family rooted in the public life of East Singhbhum:\n${family
        .map((f) => `• ${f.relation}: ${f.name}${f.note ? `, ${f.note}` : ""}`)
        .join("\n")}`,
      link: { label: "See his roots", href: "#roots" },
    },
  },
  {
    keywords: ["where", "from", "live", "lives", "based", "location", "hometown", "born", "jharkhand", "jamshedpur", "singhbhum", "mumbai"],
    answer: {
      reply: "Rahul was raised in Jamshedpur and is based between Mumbai and East Singhbhum, Jharkhand.",
      link: { label: "See his roots", href: "#roots" },
    },
  },
  {
    keywords: ["video", "watch", "interview", "youtube", "podcast", "conversation"],
    answer: {
      reply: "You can watch Rahul in conversation on this page. He is also featured on YouTube.",
      link: { label: "Open YouTube ↗", href: YOUTUBE_URL },
    },
  },
  {
    keywords: ["who", "about", "rahul", "sarangi", "introduce", "bio", "background", "summary"],
    answer: {
      reply:
        "Rahul Sarangi is an Emmy-nominated content creator and media leader with nearly 20 years across digital and linear media. He led new content at Disney+ Hotstar, MX Player and The Viral Fever, and founded Greymatter Entertainment. Today he focuses on politics and social entrepreneurship in East Singhbhum, Jharkhand.",
      link: { label: "Read more", href: "#about" },
    },
  },
];

// Words so common that they should only decide the topic when nothing else matches
const weak = new Set(["rahul", "sarangi", "who", "about", "where", "from", "now", "doing", "work", "worked", "works", "social", "number", "today", "company", "call", "live"]);

export function builtInReply(question: string): ChatReply {
  const text = ` ${question.toLowerCase().replace(/['’]/g, "").replace(/[^\p{L}\p{N}+]+/gu, " ").trim()} `;
  const has = (word: string) => text.includes(` ${word} `);

  let best: Topic | undefined;
  let bestScore = 0;
  for (const topic of topics) {
    const score = topic.keywords.reduce((sum, k) => sum + (has(k) ? (weak.has(k) ? 1 : 3) : 0), 0);
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }

  // A named company beats a general career question
  const job = jobs.find((j) => (companyAliases[j.company] ?? []).some(has));
  if (job) {
    return {
      reply: `${job.title} at ${job.company} (${job.period}).\n${job.points.map((p) => `• ${p}`).join("\n")}`,
      link: { label: "See full experience", href: "#experience" },
    };
  }

  if (best) return best.answer;

  if (["hi", "hello", "hey", "namaste", "hii", "good morning", "good evening"].some(has)) {
    return { reply: "Hello! What would you like to know about Rahul?" };
  }
  if (["thanks", "thank you", "ok", "okay", "great", "bye"].some(has)) {
    return { reply: "You're welcome. Ask me anything else about Rahul's work." };
  }
  return {
    reply:
      "I don't have an answer to that on this website. I can help with Rahul's career, awards, education, family, current work or how to contact him.",
    link: linkedin,
  };
}

/* ------------------------------------------------------------------ *
 * Instructions for the AI, built from the same content as the page
 * ------------------------------------------------------------------ */

export function systemPrompt(): string {
  return `You are the assistant on Rahul Sarangi's personal website. You are an AI, not Rahul, and you never speak as him.

Rules:
- Answer only from the facts below. If they don't cover something, say the website doesn't say, and suggest contacting Rahul on LinkedIn (${LINKEDIN_URL}).
- Rahul is active in politics. Never state or guess his party, policies, opinions, promises or election plans, and don't comment on other politicians, parties or who to vote for.
- Never make commitments or appointments for him. The website's contact form is not connected yet, so point people to LinkedIn.
- Politely decline requests unrelated to Rahul or this website.
- Reply in the visitor's language (for example Hindi or English), in at most 80 words. Use plain text without markdown. Start list items with "• ".

Facts:
Rahul Sarangi has nearly 20 years in digital and linear media, across short and long formats, scripted, unscripted and LIVE sports. He led new content at Disney+ Hotstar, MX Player and The Viral Fever (TVF), and founded Greymatter Entertainment.
Based in Mumbai and East Singhbhum, Jharkhand. Raised in Jamshedpur.

Current roles:
${roles.map((r) => `- ${r.title} (${r.label}): ${r.description}`).join("\n")}

Career:
${jobs.map((j) => `- ${jobLine(j)}. ${j.detail}. ${j.points.join(" ")}`).join("\n")}

Awards:
- Nominated for the Emmy Awards, Best Unscripted, November 2019. First Indian nominated in the Unscripted category.
${awards.map((a) => `- ${a.title}, ${a.detail}`).join("\n")}

Brands and shows he has worked with: ${brands.join(", ")}

Education: Loyola School, Jamshedpur (ISC). Bachelor's in Economics (Honours), St. Xavier's College, 2001 to 2003.

Family:
${family.map((f) => `- ${f.relation}: ${f.name}${f.note ? `, ${f.note}` : ""}`).join("\n")}

Links: LinkedIn ${LINKEDIN_URL} , YouTube interview ${YOUTUBE_URL}`;
}
