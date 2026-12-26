import type { Faq } from "@/lib/marketing";
import type { ProjectVisual } from "@/lib/project-visuals";

/**
 * Extra copy for each service's own page (/services/<slug>). The title, summary,
 * detail, inclusions and tools come from `services` in marketing.ts.
 *
 * Same rule as marketing.ts: only describe what has been built or is already
 * offered. No figures that have not been measured.
 */
export interface ServicePage {
  /** Search title, without the site name. Keep under about 45 characters. */
  metaTitle: string;
  /** Search description. Keep under about 155 characters. */
  metaDescription: string;
  heading: string;
  /** Published project whose diagram is shown at the top, or a diagram of its own. */
  diagram: { project: string } | { visual: ProjectVisual };
  /** Signs that this is the right service to start with. */
  goodFit: string[];
  faqs: Faq[];
  ctaTitle: string;
}

export const servicePages: Record<string, ServicePage> = {
  "ai-voice-agents": {
    metaTitle: "AI voice agents that answer and book calls",
    metaDescription:
      "AI voice agents that answer inbound calls, book appointments and make follow-up calls. You approve the voice and script before launch. Fixed price.",
    heading: "AI voice agents that answer, book and follow up.",
    diagram: { project: "ai-inbound-calling" },
    goodFit: [
      "Calls go to voicemail after hours or when the front desk is busy",
      "Most callers want to book, reschedule or ask the same few questions",
      "Reminder and follow-up calls never all get made",
      "Website enquiries wait too long for a call back",
    ],
    faqs: [
      {
        question: "Can the agent book appointments during the call?",
        answer:
          "Yes. It checks your calendar, books or reschedules while the caller is on the line, and writes the details to your CRM.",
      },
      {
        question: "What happens when a caller wants a person?",
        answer:
          "The agent transfers the call or takes a message, whichever you prefer. The call is logged either way, with a summary for your team.",
      },
      {
        question: "Can it make outbound calls too?",
        answer:
          "Yes. We have built agents that call back website enquiries, and agents that work through a list for appointment reminders and follow-ups, then record the outcome of each call.",
      },
      {
        question: "Do we hear it before customers do?",
        answer:
          "Yes. You choose the voice, approve the script and test the agent on real calls. It goes live when you are happy with it.",
      },
    ],
    ctaTitle: "Stop sending callers to voicemail.",
  },
  "ai-chatbots": {
    metaTitle: "AI chatbots for websites, WhatsApp and Slack",
    metaDescription:
      "AI chatbots and assistants for your website, WhatsApp, Slack or Telegram. They answer from your own content, capture leads and hand over to your team.",
    heading: "AI chatbots that answer from your own content.",
    diagram: { project: "slack-chatbot" },
    goodFit: [
      "Your team answers the same customer questions every day",
      "Visitors leave the website without asking or booking",
      "Staff interrupt each other for answers that are already written down",
      "Messages arrive on WhatsApp or the website outside working hours",
    ],
    faqs: [
      {
        question: "Where do the answers come from?",
        answer:
          "From your own content: services, prices, policies and documents you give it. Anything outside that brief is passed to a person rather than guessed.",
      },
      {
        question: "Which channels can it run on?",
        answer:
          "Your website, WhatsApp, Slack and Telegram are the usual ones. If you use another channel with an API, ask on the call.",
      },
      {
        question: "Can it be used by our own staff?",
        answer:
          "Yes. We have built a Slack assistant that answers team questions in the thread, and a Telegram assistant that handles email, calendar and records from a voice note.",
      },
      {
        question: "What does our team see when it hands over?",
        answer: "The details it collected and the full transcript, so the customer does not have to repeat themselves.",
      },
    ],
    ctaTitle: "Give the repeat questions to an assistant.",
  },
  "lead-generation": {
    metaTitle: "AI lead generation and outreach automation",
    metaDescription:
      "Automated lead generation: prospect lists built to your audience, emails found and verified, and a personalised first message written for each lead.",
    heading: "Lead lists and first messages, done for you.",
    diagram: { project: "linkedin-lead-generation" },
    goodFit: [
      "Someone on your team builds prospect lists by hand",
      "You know who you want to reach but not how to reach them at volume",
      "Outreach stops whenever client work gets busy",
      "Generic templates are being ignored",
    ],
    faqs: [
      {
        question: "How do I tell the system who to look for?",
        answer:
          "Through a short form: the audience, industry and region you want. It finds matching leads and writes them into a Google Sheet or your CRM, and you can run it again whenever you need a new list.",
      },
      {
        question: "Are the email addresses checked?",
        answer: "Yes. The system finds a professional address and validates it before anything is sent.",
      },
      {
        question: "Who are the messages sent from?",
        answer:
          "Your own Gmail account. Each message is written for that person from their role, company and background, and every lead and message is logged.",
      },
      {
        question: "Do you promise a number of leads or meetings?",
        answer:
          "No. That depends on your offer and your market. What you get is a working system, tested with you, that does the research and first contact for you.",
      },
    ],
    ctaTitle: "Keep the pipeline filling without the manual work.",
  },
  "crm-sales-automation": {
    metaTitle: "CRM and sales automation",
    metaDescription:
      "CRM automation for HubSpot and Airtable: every call, form and chat in one record, leads qualified, meetings booked and reminders sent. Fixed price.",
    heading: "CRM automation, so no lead is retyped or forgotten.",
    diagram: {
      visual: {
        outcome: "Calls, forms and chats arrive in one record per lead, with notes and a next step.",
        result: ["1 record", "Per lead"],
        flow: ["Call, form or chat", "Qualify + log", "Booked in calendar"],
        rows: ["Lead saved with source and notes", "Scored against your criteria", "Reminder or alert sent"],
        scene: "flow",
      },
    },
    goodFit: [
      "Leads arrive by phone, form and chat and end up in different places",
      "Someone copies details into the CRM by hand, or nobody does",
      "Good leads wait behind ones that were never going to buy",
      "Bookings are missed because no reminder went out",
    ],
    faqs: [
      {
        question: "Do we have to change CRM?",
        answer:
          "No. We build around the one you use. HubSpot and Airtable are the most common, and most tools with an API can be connected.",
      },
      {
        question: "How are leads qualified?",
        answer:
          "Against your own criteria. You tell us what a good lead looks like, the system asks or checks for it, and qualified leads are booked into your calendar.",
      },
      {
        question: "Can it work with a voice agent or chatbot?",
        answer:
          "Yes. We have built calling agents that update the CRM during the call and pass qualified buyers to the sales team with notes.",
      },
      {
        question: "Will we know when an important lead comes in?",
        answer: "Yes. You can get an instant alert, in Slack for example, for any lead worth a personal call.",
      },
    ],
    ctaTitle: "Put every lead in one place.",
  },
  "workflow-automation": {
    metaTitle: "n8n workflow automation services",
    metaDescription:
      "n8n workflow automation built in your own account: inbox triage, invoice extraction, content publishing and reports, with error alerts and a handover.",
    heading: "n8n workflows for the work your team repeats.",
    diagram: { project: "email-responder" },
    goodFit: [
      "Someone copies information from one tool to another every day",
      "Invoices, emails or attachments are read and typed up by hand",
      "Posting content depends on who has time that week",
      "You have automations already, but nobody knows when they fail",
    ],
    faqs: [
      {
        question: "Why n8n?",
        answer:
          "It connects to almost any tool with an API, handles AI steps well and can run in your own account, so you own the workflow and can change it later.",
      },
      {
        question: "What happens when a workflow fails?",
        answer: "Every workflow has error handling and sends an alert, so a failure is seen and fixed instead of going unnoticed.",
      },
      {
        question: "Can a person approve things before they are sent?",
        answer:
          "Yes. Our email workflow, for example, can send routine replies by itself or hold every draft for someone to approve.",
      },
      {
        question: "Can our team run it without you?",
        answer: "Yes. You get a handover session, and we can make changes and additions after launch if you want them.",
      },
    ],
    ctaTitle: "Hand over the task you repeat most.",
  },
  "custom-ai-apps": {
    metaTitle: "Custom AI web app development",
    metaDescription:
      "Custom AI web apps built around your process, with voice, chat, scoring or summaries, team logins and hosting under your own accounts. Fixed price.",
    heading: "Custom AI apps, when no existing tool fits.",
    diagram: { project: "ai-mock-sales-training" },
    goodFit: [
      "You have tried existing tools and none fits how you work",
      "Your process lives in spreadsheets that have outgrown themselves",
      "Several people need to log in, each with their own access",
      "You want AI inside your own product or client portal",
    ],
    faqs: [
      {
        question: "What have you built so far?",
        answer:
          "A sales training app where reps practise calls against an AI customer, get a scored breakdown of each one, and managers see on a dashboard who is ready for real leads.",
      },
      {
        question: "Do we need an app, or would a workflow do?",
        answer:
          "If nobody needs to log in and look at something, a workflow is usually simpler. We will say so on the call if that is your case.",
      },
      {
        question: "Where is it hosted?",
        answer: "Under your own accounts, so the app and its data stay with your business.",
      },
      {
        question: "What is it built with?",
        answer: "Usually Next.js and Supabase, with OpenAI for the AI features, Vapi for voice and n8n for the automations behind it.",
      },
    ],
    ctaTitle: "Describe the tool you wish existed.",
  },
};
