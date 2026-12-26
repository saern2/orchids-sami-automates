/**
 * Marketing copy shared by the home page, the inner pages and the chat
 * assistant, so a change here shows up everywhere at once.
 *
 * Rule for this file: every number and client name must be one the business
 * can back up. Do not add figures that have not been measured.
 */

/** Shown wherever the site states a price. Change it here only. */
export const startingPrice = "$299";

export interface Service {
  slug: string;
  title: string;
  summary: string;
  detail: string;
  includes: string[];
  connects: string[];
  /** Project category (as set in /admin) whose projects are linked from this service. */
  projectCategory?: string;
}

export const services: Service[] = [
  {
    slug: "ai-voice-agents",
    projectCategory: "Voice agents",
    title: "AI voice agents",
    summary:
      "Inbound calls answered on the first ring and outbound follow-ups made on schedule, with appointments booked while the caller is still on the line.",
    detail:
      "A caller who reaches voicemail will often try the next business instead. A voice agent picks up every call, answers questions from the script you approve, and books or reschedules directly in your calendar. The same agent calls back new enquiries, confirms appointments and reminds no-shows. When a caller needs a person, it transfers the call or takes a message.",
    includes: [
      "Inbound answering and outbound follow-up calls",
      "A voice and script you approve before go-live",
      "Live transfer or message-taking when a person is needed",
      "A log and summary of every call",
    ],
    connects: ["Vapi", "Retell", "Google Calendar", "HubSpot", "Airtable"],
  },
  {
    slug: "ai-chatbots",
    projectCategory: "Chatbots",
    title: "AI chatbots and assistants",
    summary:
      "Assistants for your website, WhatsApp, Slack or Telegram that answer from your own content, capture the lead and hand over to your team with full context.",
    detail:
      "A chatbot trained on your services, prices and policies answers the questions your team answers every day, collects the details you need and books the appointment. Internal assistants do the same for your staff, answering questions inside the channels they already use. Each one knows what it does not know: anything outside its brief is passed to a person.",
    includes: [
      "Answers drawn from your own content, not guesses",
      "Lead details captured inside the conversation",
      "Conversation memory, so follow-up questions make sense",
      "Handover to a person with the full transcript",
    ],
    connects: ["Website widget", "WhatsApp", "Slack", "Telegram", "OpenAI"],
  },
  {
    slug: "lead-generation",
    projectCategory: "Lead generation",
    title: "Lead generation and outreach",
    summary:
      "Prospect lists built on demand, each lead researched and contacted with a personalised first message, without hours of manual prospecting.",
    detail:
      "Describe the audience you want and the system finds matching leads, verifies their contact details and writes them into a clean list. From there it can research each person and send a first message written for them specifically, so your pipeline keeps filling while your team works the replies.",
    includes: [
      "Lead lists scraped to your audience, industry and region",
      "Email finding and verification",
      "Personalised first messages based on real research",
      "Everything logged in a sheet or your CRM",
    ],
    connects: ["n8n", "Apify", "OpenAI", "Google Sheets", "Gmail"],
  },
  {
    slug: "crm-sales-automation",
    title: "CRM and sales automation",
    summary:
      "Every call, form and chat lands in your CRM with notes and a next step. Leads are qualified, bookings are made and nothing is retyped.",
    detail:
      "Leads arrive from several places and usually end up in several inboxes. We route all of them into one record per person, with the conversation summary, the source and the next step, score them against your criteria, and book qualified leads straight into your calendar. Whoever follows up knows exactly where things stand.",
    includes: [
      "One contact record per lead, across calls, forms and chat",
      "Lead qualification against your own criteria",
      "Booking, confirmation and reminder messages",
      "Instant alerts for leads worth a personal call",
    ],
    connects: ["HubSpot", "Airtable", "Google Calendar", "Calendly", "Slack"],
  },
  {
    slug: "workflow-automation",
    projectCategory: "Workflows",
    title: "Workflow automation",
    summary:
      "The repeated work between your tools, automated and monitored in n8n: inbox triage, invoices, content publishing, reports and reminders.",
    detail:
      "If someone on your team copies information from one tool to another every day, that is a workflow. We map the steps, build it in n8n inside your own account, add error alerts, and hand it over so you own it and can change it. Typical builds read and summarise email attachments, extract invoice data into a sheet, or publish content on a schedule.",
    includes: [
      "Built in your own n8n account, so you own it",
      "Error handling and alerts on every workflow",
      "A handover session so your team can run it",
      "Changes and additions after launch",
    ],
    connects: ["n8n", "OpenAI", "Gemini", "Google Workspace", "Any tool with an API"],
  },
  {
    slug: "custom-ai-apps",
    projectCategory: "Web apps",
    title: "Custom AI web apps",
    summary:
      "When an off-the-shelf tool does not fit, we build the app: a web interface your team logs into, with AI doing the heavy lifting behind it.",
    detail:
      "Some problems need more than a workflow. We have built a sales training app where reps practise calls against an AI customer and managers see scored results. The same approach covers internal dashboards, client portals and tools built around a process that is specific to your business.",
    includes: [
      "A web app designed around your process",
      "AI features built in: voice, chat, scoring, summaries",
      "Logins and roles for your team",
      "Hosting set up under your own accounts",
    ],
    connects: ["Next.js", "Vapi", "OpenAI", "Supabase", "n8n"],
  },
];

export const steps = [
  {
    title: "A 15-minute call",
    body: "You walk us through how leads, calls and repetitive tasks are handled today and where things slip through. No preparation needed.",
  },
  {
    title: "A fixed price and a date",
    body: "You get a clear scope, a fixed price and a go-live date before any work starts. If it is not a fit, we say so.",
  },
  {
    title: "Build and test together",
    body: "We build it in your accounts. You try it, review the results and ask for changes until it works the way your business does.",
  },
  {
    title: "Go live, with support",
    body: "The system runs, every action is logged where you can see it, and we stay on hand to adjust and extend it.",
  },
];

export interface Industry {
  slug: string;
  name: string;
  problem: string;
  handled: string[];
  /** Slugs of the services most often built for this industry; linked from the industries page. */
  services: string[];
  /** Slug of a published project built for this kind of business, if there is one. */
  project?: string;
}

export const industries: Industry[] = [
  {
    slug: "medical-clinics",
    services: ["ai-voice-agents", "ai-chatbots"],
    project: "ai-inbound-calling",
    name: "Medical and dental clinics",
    problem:
      "Patients call before work, at lunch and after hours, exactly when the front desk is busiest or closed, and no-shows leave gaps in the day.",
    handled: ["Appointment booking and rescheduling", "Reminder and follow-up calls", "Questions on services, hours and locations"],
  },
  {
    slug: "real-estate",
    services: ["ai-voice-agents", "crm-sales-automation"],
    project: "real-estate-calling-agent",
    name: "Real estate",
    problem:
      "A buyer who enquires online has usually contacted several agents. Whoever responds first is usually the one who gets the conversation.",
    handled: ["Call-back within moments of an enquiry", "Lead qualification before your team steps in", "Viewing and consultation booking"],
  },
  {
    slug: "agencies",
    services: ["lead-generation", "workflow-automation"],
    name: "Agencies and B2B services",
    problem: "Prospecting, research and first-touch outreach eat the hours that should go to clients and closing.",
    handled: ["Lead lists built to your target audience", "Research and personalised outreach", "Replies and meetings logged in your CRM"],
  },
  {
    slug: "home-services",
    services: ["ai-voice-agents", "ai-chatbots"],
    name: "Home services",
    problem: "You are on a job with your hands full when the next customer calls, and they will not wait for a call back.",
    handled: ["Calls and chats answered while you work", "Job details and address captured", "Quote visits booked into your calendar"],
  },
  {
    slug: "professional-services",
    services: ["ai-chatbots", "workflow-automation"],
    name: "Law and professional firms",
    problem: "New-client enquiries interrupt billable work, and an intake that is missed is often a client lost to another firm.",
    handled: ["First-contact intake by phone or chat", "Consultation booking", "Documents and emails summarised for the fee earner"],
  },
  {
    slug: "creators-and-coaches",
    services: ["workflow-automation", "ai-chatbots"],
    name: "Coaches and content businesses",
    problem: "Posting consistently, researching what works and answering the same questions takes time away from the actual work.",
    handled: ["Posts and reels produced and published on a schedule", "Channel and topic research in one sheet", "Assistants that answer audience and client questions"],
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "What can you automate?",
    answer:
      "Anything that follows a pattern: answering calls and chats, booking appointments, following up leads, building prospect lists, sorting email, extracting data from documents, publishing content and moving information between your tools. If you can describe the steps, we can usually automate them.",
  },
  {
    question: "Will a voice agent sound like a robot?",
    answer:
      "No. You choose the voice, we write the script together, and you hear it on a real call before it goes live. Callers can ask for a person at any time and the agent hands the call over.",
  },
  {
    question: "What happens when the AI can't answer?",
    answer:
      "It takes a message, books a callback or hands over to a person, whichever you prefer. Either way the conversation is logged and you get a summary.",
  },
  {
    question: "What does it connect to?",
    answer:
      "Google Calendar, Calendly, HubSpot, Airtable, Google Sheets, WhatsApp, Gmail, Slack and most tools with an API, through n8n. If you use something else, ask on the call.",
  },
  {
    question: "How long until it's live?",
    answer:
      "It depends on how many tools and rules are involved. You get a go-live date after the free call, before any work starts.",
  },
  {
    question: "What does it cost?",
    answer:
      `Projects start from ${startingPrice}. What yours costs depends on what it has to do and which tools it connects to. After the free call you get one fixed price, so you know the full cost of the build before you commit. There are no hourly surprises.`,
  },
  {
    question: "Is our customer data safe?",
    answer:
      "Everything runs inside your own accounts and tools. Calls, bookings and customer details stay where they are today, and you control who has access.",
  },
  {
    question: "Do we own what you build?",
    answer:
      "Yes. Agents and workflows are built inside your own accounts, so they stay with your business and you control who has access.",
  },
];

/** Names shown in the scrolling strip: named clients first, then the tools systems are built on. */
export const worksWith = [
  "Elite VCM",
  "USA BUYS LAND",
  "Vapi",
  "Retell",
  "n8n",
  "HubSpot",
  "Airtable",
  "Google Calendar",
  "Calendly",
  "WhatsApp",
  "Slack",
  "OpenAI",
  "Gemini",
  "Apify",
];

export interface Stat {
  value: string;
  label: string;
}

/** Figures supplied by the business owner. The review rating is added at render time from site settings. */
export const baseStats: Stat[] = [
  { value: "$35,000", label: "estimated revenue and cost saved on larger call volumes" },
  { value: "70+", label: "clients served" },
  { value: "2 yrs", label: "building AI systems" },
];
