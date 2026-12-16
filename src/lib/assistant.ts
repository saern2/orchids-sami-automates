import { faqs, industries, services } from "@/lib/marketing";

/**
 * Built-in answers for the site assistant. Used when no CHAT_WEBHOOK_URL is
 * configured, and as the fallback whenever the webhook fails, so the widget
 * always answers. Every answer is assembled from the site's own copy.
 */
export interface AssistantReply {
  reply: string;
  /** Which follow-up button the widget should offer. Resolved to a URL on the client from a fixed list. */
  action: "book" | "contact" | "services" | "work" | null;
}

interface Intent {
  keywords: string[];
  reply: string;
  action: AssistantReply["action"];
}

const faq = (start: string) => faqs.find((f) => f.question.startsWith(start))?.answer ?? "";

const intents: Intent[] = [
  {
    keywords: ["price", "pricing", "cost", "costs", "charge", "fee", "fees", "budget", "expensive", "quote", "much"],
    reply: faq("What does it cost"),
    action: "book",
  },
  {
    keywords: ["long", "timeline", "fast", "quick", "soon", "deadline", "live", "launch", "time"],
    reply: faq("How long"),
    action: "book",
  },
  {
    keywords: ["robot", "robotic", "voice", "sound", "natural", "human"],
    reply: faq("Will a voice agent"),
    action: "book",
  },
  {
    keywords: ["connect", "integrate", "integration", "integrations", "crm", "hubspot", "calendar", "calendly", "airtable", "sheets", "zapier", "tools", "api"],
    reply: faq("What does it connect"),
    action: "services",
  },
  {
    keywords: ["safe", "security", "secure", "privacy", "data", "gdpr", "hipaa", "confidential", "own", "ownership"],
    reply: `${faq("Is our customer data")} ${faq("Do we own")} For compliance requirements specific to your industry, raise them on the call so they are part of the scope.`,
    action: "book",
  },
  {
    keywords: ["transfer", "handover", "escalate", "cant", "can't", "unknown", "fail", "wrong", "mistake"],
    reply: faq("What happens when"),
    action: null,
  },
  {
    keywords: ["call", "calls", "calling", "phone", "inbound", "outbound", "voicemail", "receptionist", "answering", "vapi", "retell"],
    reply: services[0].summary,
    action: "services",
  },
  {
    keywords: ["chatbot", "chatbots", "chat", "whatsapp", "widget", "telegram", "slack", "bot"],
    reply: services[1].summary,
    action: "services",
  },
  {
    keywords: ["booking", "bookings", "appointment", "appointments", "schedule", "scheduling", "reschedule", "no-show", "reminder"],
    reply: services[3].summary,
    action: "services",
  },
  {
    keywords: ["lead", "leads", "prospect", "prospects", "prospecting", "outreach", "scrape", "scraper", "scraping", "linkedin"],
    reply: services[2].summary,
    action: "services",
  },
  {
    keywords: ["n8n", "workflow", "workflows", "automation", "automate", "automations", "invoice", "invoices", "report", "reports", "inbox", "content"],
    reply: `${services[4].summary} ${faq("What can you automate")}`,
    action: "services",
  },
  {
    keywords: ["app", "apps", "dashboard", "portal", "software", "custom", "website"],
    reply: services[5].summary,
    action: "services",
  },
  {
    keywords: ["services", "service", "offer", "build", "provide"],
    reply: `We build six kinds of system: ${services.map((s) => s.title).join("; ")}. Each one connects to the tools you already use.`,
    action: "services",
  },
  {
    keywords: ["example", "examples", "portfolio", "work", "case", "cases", "projects", "clients", "client", "proof", "reviews"],
    reply:
      "Our work covers voice agents for a medical practice (Elite VCM) and a US real estate company (USA BUYS LAND), plus lead generation, chatbot, workflow and web app projects. Each one has its own page with what it does and what changed for the client.",
    action: "work",
  },
  {
    keywords: ["industry", "industries", "clinic", "medical", "dental", "dentist", "law", "lawyer", "legal", "salon", "spa", "plumber", "hvac", "contractor", "estate", "realtor"],
    reply: `We work with ${industries.map((i) => i.name.toLowerCase()).join(", ")}. If yours is not on the list, the same approach usually still applies.`,
    action: "book",
  },
  {
    keywords: ["book", "meeting", "talk", "speak", "demo", "consultation", "contact", "email", "reach", "start", "started", "hire"],
    reply:
      "The quickest way is a free 15-minute call. You explain how leads, calls and repetitive work are handled today, and you get what we would build, a fixed price and a go-live date.",
    action: "book",
  },
  {
    keywords: ["who", "sami", "team", "about", "company", "located", "location", "based", "experience"],
    reply:
      "Sami Automates is run by Sami Memon, a computer science graduate of Khalifa University. You deal directly with the person who builds and supports your system.",
    action: "contact",
  },
];

const fallback: AssistantReply = {
  reply:
    "I can answer questions about what we build, pricing, timelines and the tools we connect to. For anything specific to your business, a free 15-minute call is the fastest route, or send a message and we reply within 24 hours.",
  action: "book",
};

const greeting = /^(hi|hey|hello|salam|assalam|good (morning|afternoon|evening))\b/;

export function scriptedReply(message: string): AssistantReply {
  const text = message.toLowerCase();
  const words = new Set(text.replace(/[^a-z0-9'\- ]+/g, " ").split(/\s+/).filter(Boolean));

  let best: Intent | null = null;
  let bestScore = 0;
  for (const intent of intents) {
    const score = intent.keywords.reduce((n, k) => n + (words.has(k) ? 1 : 0), 0);
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }
  if (best) return { reply: best.reply, action: best.action };

  if (greeting.test(text.trim())) {
    return {
      reply: "Hello. Ask me about AI agents, chatbots, automation, pricing or how long a build takes, and I will point you to the right answer.",
      action: null,
    };
  }
  return fallback;
}
