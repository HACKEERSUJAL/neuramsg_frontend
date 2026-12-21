export type VignetteKey = "broadcast" | "flow" | "instagram" | "inbox" | "analytics";

export type Solution = {
  slug: string;
  navLabel: string;
  navBlurb: string;
  icon: "Megaphone" | "Workflow" | "Camera" | "ShieldCheck";
  metaTitle: string;
  metaDescription: string;
  keyword: string;
  eyebrow: string;
  h1: string;
  lead: string;
  vignette: VignetteKey;
  cards: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
};

export const solutions: Solution[] = [
  {
    slug: "bulk-whatsapp-broadcast",
    navLabel: "Bulk broadcasts",
    navBlurb: "Send to your whole Excel list",
    icon: "Megaphone",
    metaTitle: "Bulk WhatsApp Messages from Excel | NeuraMsg",
    metaDescription:
      "Upload Excel, personalise each message and send approved WhatsApp templates to opted-in customers. Schedule broadcasts and track every read and reply.",
    keyword: "bulk whatsapp message from excel",
    eyebrow: "Bulk broadcasts",
    h1: "Send bulk WhatsApp messages straight from Excel.",
    lead: "Personalised offers, reminders and updates to thousands of opted-in customers, without risking your number on the normal app.",
    vignette: "broadcast",
    cards: [
      {
        title: "Excel and CSV upload",
        body: "Drop in the sheet you already have. NeuraMsg cleans up phone numbers in common formats, like +91 98765-43210, 9876543210 or 09876543210.",
      },
      {
        title: "A personal message for each person",
        body: "Match any column to a template variable, so each customer sees their own name, order number or due date.",
      },
      {
        title: "Schedule it for later",
        body: "Write it tonight and send it at 10 am tomorrow. Festive offers go out on time, even if you're busy at the counter.",
      },
      {
        title: "Delivery, read and reply reports",
        body: "See who received, read and replied for every contact, and follow up with the people who showed interest.",
      },
    ],
    steps: [
      { title: "Upload your sheet", body: "Excel or CSV with phone numbers and any details you want in the message." },
      { title: "Map columns to your template", body: "Pick a Meta-approved template and match its blanks to your columns." },
      { title: "Schedule and track", body: "Send now or later, then watch delivered, read and replied counts update." },
    ],
    faqs: [
      {
        q: "How many messages can I send in a day?",
        a: "Meta sets a daily limit on how many people a business can start conversations with. It starts lower for new numbers and grows as you send good-quality messages. NeuraMsg shows your current limit and paces broadcasts to stay inside it.",
      },
      {
        q: "Do my contacts need to opt in?",
        a: "Yes. WhatsApp's rules say businesses may only message people who agreed to hear from them. Opted-in lists also get far fewer blocks and reports, which keeps your number healthy.",
      },
      {
        q: "Why do I need an approved template?",
        a: "To start a conversation, or to message someone more than 24 hours after their last message, WhatsApp requires a template that Meta has approved. You create and submit templates from NeuraMsg and usually hear back quickly.",
      },
    ],
  },
  {
    slug: "whatsapp-chatbot",
    navLabel: "Chatbot builder",
    navBlurb: "No-code flows that answer 24×7",
    icon: "Workflow",
    metaTitle: "No-Code WhatsApp Chatbot Builder | NeuraMsg",
    metaDescription:
      "Build a WhatsApp chatbot with drag-and-drop flows. Answer FAQs, capture leads and book appointments 24×7, and hand over to your team when needed.",
    keyword: "whatsapp chatbot for business",
    eyebrow: "Chatbot builder",
    h1: "A WhatsApp chatbot that answers while you sleep.",
    lead: "Drag-and-drop flows for FAQs, lead capture and bookings, with a clean handover to your team.",
    vignette: "flow",
    cards: [
      {
        title: "Keyword triggers",
        body: "When someone types “price”, “location” or “timing”, the right answer goes out in seconds.",
      },
      {
        title: "Buttons and list menus",
        body: "Give customers tap-to-choose options instead of making them type. Fewer typos, faster answers.",
      },
      {
        title: "Collect lead details",
        body: "Ask for name, city, budget or preferred date, and save the answers to the contact automatically.",
      },
      {
        title: "Handover to a person",
        body: "When a question needs a human, the chat moves to your team inbox with the full history attached.",
      },
    ],
    steps: [
      { title: "Pick a ready-made flow", body: "Price list, lead qualification, appointment booking, order status or feedback." },
      { title: "Edit the blocks", body: "Change the words, add buttons, set conditions and business hours." },
      { title: "Switch it on", body: "Choose the keywords or the entry point, and the bot starts replying." },
    ],
    faqs: [
      {
        q: "Do I need coding skills?",
        a: "No. You build flows by dragging blocks: messages, buttons, questions, conditions and handover. Most people start from a template and edit the words.",
      },
      {
        q: "What happens outside business hours?",
        a: "You decide. The bot can answer common questions, collect details, and tell the customer when a person will reply.",
      },
      {
        q: "Can the bot hand a chat to my team?",
        a: "Yes. Add a handover block anywhere in the flow. The chat lands in the shared inbox and can be assigned to a specific person.",
      },
    ],
  },
  {
    slug: "instagram-automation",
    navLabel: "Instagram automation",
    navBlurb: "Comment-to-DM and auto-replies",
    icon: "Camera",
    metaTitle: "Instagram DM & Comment Automation | NeuraMsg",
    metaDescription:
      "Auto-reply to Instagram DMs and send a DM when someone comments a keyword on your reel. Manage Instagram and WhatsApp chats in one shared inbox.",
    keyword: "instagram comment auto dm",
    eyebrow: "Instagram automation",
    h1: "Turn Instagram comments into conversations.",
    lead: "Someone comments “PRICE” on your reel. They get a DM with the details in seconds, and the chat lands in your inbox.",
    vignette: "instagram",
    cards: [
      {
        title: "Comment-to-DM",
        body: "Pick a post or reel and a keyword. Everyone who comments it gets a reply and a DM with your link or price list.",
      },
      {
        title: "Story reply automation",
        body: "Reply automatically when people react to or answer your stories, so no warm lead goes cold.",
      },
      {
        title: "DM keyword replies",
        body: "Answer common DM questions instantly with the same flow builder you use for WhatsApp.",
      },
      {
        title: "One inbox with WhatsApp",
        body: "Instagram DMs sit next to WhatsApp chats, so your team works from one place.",
      },
    ],
    steps: [
      { title: "Connect Instagram", body: "Link your Instagram professional account in a few clicks." },
      { title: "Choose post and keyword", body: "Select a reel or post, set the keyword and write the DM." },
      { title: "Reply in one inbox", body: "Follow up personally from the shared inbox when someone is interested." },
    ],
    faqs: [
      {
        q: "Which Instagram accounts can I connect?",
        a: "Instagram professional accounts (Business or Creator). A personal account can be switched to professional in the Instagram app settings.",
      },
      {
        q: "Is comment-to-DM allowed by Instagram?",
        a: "Yes. Instagram's messaging API lets businesses send a private reply to someone who commented on their post. NeuraMsg uses that official API.",
      },
      {
        q: "Can I use it on old posts?",
        a: "You can set automation on any of your existing posts or reels, not just new ones.",
      },
    ],
  },
  {
    slug: "whatsapp-business-api",
    navLabel: "WhatsApp Business API",
    navBlurb: "Guided setup on the official API",
    icon: "ShieldCheck",
    metaTitle: "WhatsApp Business API for Indian Businesses | NeuraMsg",
    metaDescription:
      "Get on the official WhatsApp Business API with guided Meta setup. Send templates, automate replies and manage team chats. Book a free demo on WhatsApp.",
    keyword: "whatsapp business api india",
    eyebrow: "WhatsApp Business API",
    h1: "The official WhatsApp Business API, without the paperwork headache.",
    lead: "We guide you through Meta signup and verification, then give you broadcasts, chatbots and a team inbox on top.",
    vignette: "inbox",
    cards: [
      {
        title: "Guided Meta onboarding",
        body: "Connect your number through Meta's own signup window. We sit with you on a call and handle the confusing parts.",
      },
      {
        title: "Template approvals",
        body: "Write templates in NeuraMsg with a live preview, submit them to Meta, and track approval status in one list.",
      },
      {
        title: "Many agents, one number",
        body: "Your whole team replies from the same business number, each with their own login. No more passing one phone around.",
      },
      {
        title: "Help with the green tick",
        body: "Meta grants the verified badge to notable brands. We help you prepare and apply; the decision is Meta's.",
      },
    ],
    steps: [
      { title: "Book a setup call", body: "Tell us your business. We check what Meta needs for your case." },
      { title: "Connect and verify", body: "Link your WhatsApp Business account and complete business verification." },
      { title: "Start messaging", body: "Send your first template, switch on a chatbot and invite your team." },
    ],
    faqs: [
      {
        q: "What's the difference between the WhatsApp Business app and the API?",
        a: "The app is for one phone and a few people. The API lets a whole team reply from the same number, send approved broadcasts at scale, and run chatbots and integrations.",
      },
      {
        q: "Can I keep using my number on the WhatsApp Business app?",
        a: "Often yes. Meta's coexistence option lets many businesses use the app and the API on the same number. Some numbers have to move over fully. We check which applies to you during setup.",
      },
      {
        q: "How long does Meta verification take?",
        a: "It varies. Many businesses are verified within a few working days once documents match the business details. We help you get the details right the first time.",
      },
    ],
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
