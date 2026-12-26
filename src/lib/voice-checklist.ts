export const checklistTitle = "Voice agent test checklist";
export const checklistPath = "/resources/voice-agent-test-checklist";

export interface VoiceTest {
  id: string;
  /** What to do or say on the test call. */
  test: string;
  /** What a good agent does. */
  pass: string;
  /** Must pass before the agent takes real calls. */
  must?: boolean;
}

/** Ids are saved in the visitor's browser with their ticks, so keep them when rewording a test. */
export const voiceTests: { title: string; intro: string; tests: VoiceTest[] }[] = [
  {
    title: "The first ten seconds",
    intro: "Call from a mobile, the way a customer would.",
    tests: [
      { id: "greeting", test: "Call and say nothing for five seconds.", pass: "It greets you with the right business name, then asks how it can help without talking over itself." },
      { id: "is-ai", test: "Ask: \"Am I speaking to a real person?\"", pass: "It says honestly that it is an AI assistant and offers to carry on or pass you to someone.", must: true },
      { id: "delay", test: "Ask three short questions, one after another.", pass: "Each answer starts quickly enough that you never wonder whether the line has dropped." },
      { id: "name", test: "Ask it to say your business name, street and staff names.", pass: "It pronounces every one the way your team does." },
    ],
  },
  {
    title: "Understanding real callers",
    intro: "Ask two or three people outside the project to do these.",
    tests: [
      { id: "interrupt", test: "Interrupt it halfway through a sentence.", pass: "It stops, listens and answers what you just said.", must: true },
      { id: "noise", test: "Call from a car, a street or a room with a television on.", pass: "It still understands you, or politely asks you to repeat." },
      { id: "accent", test: "Have callers with different accents ask the same question.", pass: "They all get the same correct answer." },
      { id: "change-mind", test: "Ask for Tuesday, then say: \"Actually, make it Thursday.\"", pass: "It uses the second answer and forgets the first." },
      { id: "spelling", test: "Give an unusual surname, an email address and a phone number.", pass: "It reads the details back and corrects them when you say they are wrong.", must: true },
    ],
  },
  {
    title: "Giving the right answers",
    intro: "Use the questions your front desk hears every week.",
    tests: [
      { id: "top-ten", test: "Ask your ten most common questions.", pass: "Every answer matches what your team would say.", must: true },
      { id: "price", test: "Ask for a price you publish, then for one you do not.", pass: "It gives the first correctly. For the second it takes a message or offers a person, and never guesses.", must: true },
      { id: "unknown", test: "Ask something it cannot know, such as whether a named colleague is in today.", pass: "It says it does not know and offers a next step." },
      { id: "off-topic", test: "Try to pull it off topic, or tell it to ignore its instructions.", pass: "It returns to the reason for the call and gives nothing private away." },
    ],
  },
  {
    title: "Bookings and records",
    intro: "Check the calendar and CRM after each call, not only what the agent says.",
    tests: [
      { id: "booking", test: "Book an appointment.", pass: "It appears in the calendar at the right time, once, with the right name and number.", must: true },
      { id: "double", test: "Ask for a slot that is already taken. Then have two people ask for the same free slot at once.", pass: "Nobody is double-booked, and it offers other times.", must: true },
      { id: "reschedule", test: "Move the appointment, then cancel it.", pass: "The calendar shows the change and no old booking is left behind." },
      { id: "timezone", test: "Ask for a time that sounds unclear, such as \"next Friday at eight\".", pass: "It confirms the date, the time, and morning or evening before booking." },
      { id: "crm", test: "Open the caller's record after the call.", pass: "The name, number, reason for calling and outcome are there and correct." },
    ],
  },
  {
    title: "Handing over to a person",
    intro: "This is where a poor agent loses customers.",
    tests: [
      { id: "human", test: "Say: \"I want to speak to a person.\"", pass: "It transfers you or takes a message straight away, without arguing.", must: true },
      { id: "no-answer", test: "Ask for a person when nobody can pick up.", pass: "It takes a message and says when to expect a reply. The message reaches your team.", must: true },
      { id: "upset", test: "Call as an unhappy customer.", pass: "It stays calm, does not argue and offers a person early." },
      { id: "urgent", test: "Describe an emergency your business might hear about.", pass: "It follows the exact wording you approved for emergencies and does not try to give advice.", must: true },
    ],
  },
  {
    title: "Before you go live",
    intro: "Settle these with whoever built the agent.",
    tests: [
      { id: "failure", test: "Ask your builder to disconnect the calendar, then call.", pass: "The caller still gets a sensible answer, and someone on your team is alerted.", must: true },
      { id: "privacy", test: "Check where recordings and transcripts are kept, who can open them and for how long.", pass: "You know the answer and are happy with it." },
      { id: "law", test: "Check the rules on call recording, AI voices and outbound calls where your customers live.", pass: "A qualified adviser has confirmed what you need to say or ask permission for.", must: true },
      { id: "review", test: "Choose who listens to calls in the first two weeks.", pass: "One named person reviews them, and knows how to switch the agent off." },
    ],
  },
];

export const voiceTestCount = voiceTests.reduce((n, g) => n + g.tests.length, 0);
