import type { Project } from "@/lib/types";

/**
 * Card presentation for each project: the result-led line under the card and
 * the contents of its coded thumbnail. Keyed by project slug. A project with
 * no entry here (for example one added later in /admin) falls back to its own
 * summary and a thumbnail derived from its category and stack.
 *
 * Keep every line factual. Add measured numbers here when you have them, e.g.
 * result: ["4h to 18s", "Reply time"].
 */
export interface ProjectVisual {
  /** One sentence shown under the card: what changed for the client. */
  outcome: string;
  /** Badge in the thumbnail's top-right corner: [bold part, small label]. */
  result: [string, string];
  /** Three stages of the system, left to right. */
  flow: [string, string, string];
  /** Two or three lines the system produces. */
  rows: string[];
  scene: "call" | "flow";
}

const visuals: Record<string, ProjectVisual> = {
  "ai-inbound-calling": {
    outcome: "Every patient call answered around the clock, with appointments booked and the CRM updated during the call.",
    result: ["24/7", "Call answering"],
    flow: ["Inbound call", "Voice agent", "Booked + CRM"],
    rows: ["Do you have anything Thursday?", "Booked: Thu 2:30 PM, new patient"],
    scene: "call",
  },
  "outbound-calling-agent": {
    outcome: "Patient reminders and care follow-ups completed on schedule, with every call outcome logged for the team.",
    result: ["On schedule", "Follow-ups"],
    flow: ["Patient list", "Calling agent", "Logged"],
    rows: ["Calling to confirm tomorrow at 10:00", "Confirmed. Follow-up email sent"],
    scene: "call",
  },
  "real-estate-calling-agent": {
    outcome: "Website enquiries called back within moments and qualified, so the sales team speaks only to serious buyers.",
    result: ["Instant", "Call-back"],
    flow: ["Web enquiry", "Calling agent", "Qualified"],
    rows: ["You asked about the 5-acre lot?", "Qualified. Passed to sales team"],
    scene: "call",
  },
  "linkedin-lead-generation": {
    outcome: "Prospecting reduced to pasting a profile link: research, verified email and a personalised message, sent.",
    result: ["1 link", "To sent email"],
    flow: ["Profile link", "Research", "Email sent"],
    rows: ["Profile researched", "Email found and verified", "Personalised message sent"],
    scene: "flow",
  },
  "lead-scraper-automation": {
    outcome: "Prospect lists on demand: describe the audience in a form and a clean, structured lead list lands in Google Sheets.",
    result: ["On demand", "Lead lists"],
    flow: ["Audience", "Scraper", "Google Sheet"],
    rows: ["Industry, region, audience", "Leads scraped and cleaned", "Rows written to the sheet"],
    scene: "flow",
  },
  "slack-chatbot": {
    outcome: "Common team questions answered in the Slack thread, with conversation memory, without interrupting a colleague.",
    result: ["In-thread", "Answers"],
    flow: ["Question", "Assistant", "Thread reply"],
    rows: ["Real question detected", "Answer posted in the thread", "Context kept for follow-ups"],
    scene: "flow",
  },
  "email-responder": {
    outcome: "Attachments read, summarised and answered with a draft reply, so the inbox takes minutes instead of the morning.",
    result: ["Drafted", "Replies"],
    flow: ["New email", "Summarise", "Draft reply"],
    rows: ["PDF and Word attachments read", "Summary written", "Reply drafted and logged"],
    scene: "flow",
  },
  "reddit-lead-extractor": {
    outcome: "Hiring posts that match your skills collected weekly, with title, budget and contact details in one sheet.",
    result: ["Weekly", "Lead scan"],
    flow: ["Hiring posts", "Skill filter", "Google Sheet"],
    rows: ["Subreddits scanned", "Matching posts selected", "Budget and contact captured"],
    scene: "flow",
  },
  "ai-mock-sales-training": {
    outcome: "Sales reps practise against an AI customer and get scored, so managers know who is ready for real leads.",
    result: ["Scored", "Practice calls"],
    flow: ["Rep calls", "AI customer", "Scorecard"],
    rows: ["Roleplay conversation", "Each call scored", "Readiness visible to managers"],
    scene: "flow",
  },
  "linkedin-post-generator": {
    outcome: "A one-line idea becomes a finished LinkedIn post in your tone, with a matching image and hashtags.",
    result: ["1 line", "To ready post"],
    flow: ["Short idea", "Write + image", "Ready post"],
    rows: ["Post written in your tone", "Image generated", "Hashtags added"],
    scene: "flow",
  },
  "social-media-automation": {
    outcome: "A week of reels produced and published to Instagram and YouTube from one spreadsheet, on a schedule.",
    result: ["Scheduled", "Publishing"],
    flow: ["Sheet row", "Reel builder", "Published"],
    rows: ["Row read from the sheet", "Reel generated in Canva", "Published on schedule"],
    scene: "flow",
  },
  "youtube-scraper": {
    outcome: "A channel's full picture in one sheet: subscriber and view counts, per-video metrics and transcripts.",
    result: ["1 sheet", "Full channel data"],
    flow: ["Channel link", "Data pull", "Google Sheet"],
    rows: ["Channel statistics", "Per-video metrics", "Full transcripts"],
    scene: "flow",
  },
  "news-scraper": {
    outcome: "Only the stories that matter, tagged by sentiment and delivered to WhatsApp, Telegram or email.",
    result: ["Filtered", "News alerts"],
    flow: ["News sources", "Sentiment", "Alert sent"],
    rows: ["Latest stories collected", "Positive, negative or neutral", "Headlines delivered"],
    scene: "flow",
  },
  "invoice-generator": {
    outcome: "Invoices dropped into a Drive folder become structured rows: supplier, dates, totals and line items.",
    result: ["Zero", "Retyping"],
    flow: ["Invoice file", "Extraction", "Sheet rows"],
    rows: ["Supplier and dates", "Totals", "Line items"],
    scene: "flow",
  },
  "json-prompts-generator": {
    outcome: "Plain-language requests turned into validated JSON prompts and stored for reuse across AI workflows.",
    result: ["Validated", "JSON prompts"],
    flow: ["Plain text", "Builder", "Stored JSON"],
    rows: ["Request described", "JSON generated and validated", "Saved for reuse"],
    scene: "flow",
  },
  "mia-ai-assistant": {
    outcome: "Email, calendar, web search and records handled from a single Telegram voice note, with memory.",
    result: ["1 voice note", "Admin done"],
    flow: ["Voice note", "Assistant", "Task done"],
    rows: ["Email read or sent", "Calendar event managed", "Airtable updated"],
    scene: "flow",
  },
};

/** True when the project has its own diagram above, which then replaces the uploaded cover on its page. */
export const hasDiagram = (slug: string): boolean => slug in visuals;

export function visualFor(project: Project): ProjectVisual {
  const known = visuals[project.slug];
  if (known) return known;

  const isVoice = /voice|call/i.test(project.category);
  return {
    outcome: project.summary,
    result: [project.category, "System"],
    flow: ["Trigger", project.stack[0] ?? "Automation", "Result"],
    rows: (project.results.length > 0 ? project.results : project.features).slice(0, 3),
    scene: isVoice ? "call" : "flow",
  };
}
