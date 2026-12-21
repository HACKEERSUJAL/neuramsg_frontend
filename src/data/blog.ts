export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; text: string };

export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  keyword: string;
  date: string; // ISO
  readMins: number;
  cover: { src: string; alt: string };
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "whatsapp-business-app-vs-api",
    title: "WhatsApp Business app vs WhatsApp Business API: which one does your business need?",
    metaTitle: "WhatsApp Business App vs API: Which Do You Need?",
    description:
      "The WhatsApp Business app is free and simple. The API adds team inboxes, broadcasts and chatbots. Here's how to tell which one your business needs.",
    keyword: "whatsapp business app vs api",
    date: "2026-12-21",
    readMins: 5,
    cover: { src: "/images/stock/hands-phone.jpg", alt: "Hands holding a smartphone" },
    body: [
      {
        type: "p",
        text: "Most Indian businesses start with the free WhatsApp Business app. It's on your phone, it has a catalogue and quick replies, and customers already know how to use WhatsApp. So when does it make sense to move to the WhatsApp Business API, and what actually changes?",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "Stay on the app if one or two people handle every chat and you send offers to a few dozen people at a time. Move to the API when several people need to reply from the same number, when you want to message hundreds or thousands of customers properly, or when you want a chatbot to answer common questions.",
      },
      { type: "h2", text: "Side by side" },
      {
        type: "table",
        head: ["", "WhatsApp Business app", "WhatsApp Business API"],
        rows: [
          ["Who replies", "Whoever holds the phone (plus a few linked devices)", "A whole team, each with their own login"],
          ["Sending to many people", "Broadcast lists, limited and manual", "Approved templates to large opted-in lists, scheduled and tracked"],
          ["Chatbots", "Greeting and away messages", "Full flows: buttons, lists, conditions, handover"],
          ["Reports", "Basic", "Delivered, read and replied per message and campaign"],
          ["Integrations", "None", "CRM, e-commerce, sheets, your own systems"],
          ["Cost", "Free", "Meta charges per template message, plus the software you use"],
        ],
      },
      { type: "h2", text: "What the API does not change" },
      {
        type: "p",
        text: "Customers still see your business name and chat with you in their normal WhatsApp. They don't install anything. Your messages still need to be wanted: WhatsApp rules say you may only message people who agreed to hear from you, on the app and the API alike.",
      },
      { type: "h2", text: "Can you keep your number?" },
      {
        type: "p",
        text: "Often, yes. Meta's coexistence option lets many businesses connect the number they already use in the WhatsApp Business app to the API and keep using the app on their phone. Some numbers can't use coexistence and have to move fully to the API. A setup partner can check which applies to you before you start.",
      },
      { type: "h2", text: "Signs you've outgrown the app" },
      {
        type: "ul",
        items: [
          "Staff pass one phone around, or share a login on several laptops.",
          "Chats get missed because nobody knows who is handling what.",
          "You copy-paste the same offer to hundreds of contacts before every festival.",
          "Customers ask the same five questions all day.",
          "When an employee leaves, their customer chats leave with them.",
        ],
      },
      {
        type: "p",
        text: "If two or more of these sound familiar, the API will save you time every single day. NeuraMsg is built on the official WhatsApp Business Platform and we set it up with you on a call, so you don't have to work through Meta's paperwork alone.",
      },
    ],
  },
  {
    slug: "send-bulk-whatsapp-messages-from-excel",
    title: "How to send bulk WhatsApp messages from Excel without getting blocked",
    metaTitle: "Send Bulk WhatsApp Messages from Excel (Safely)",
    description:
      "A step-by-step guide to sending WhatsApp broadcasts from an Excel sheet using the official API, and the habits that keep your number's quality high.",
    keyword: "send bulk whatsapp messages from excel",
    date: "2026-12-21",
    readMins: 6,
    cover: { src: "/images/stock/d2c-owner-packages.jpg", alt: "A business owner checking an order on her phone next to parcels" },
    body: [
      {
        type: "p",
        text: "Almost every business has a customer list in Excel. The tempting shortcut is a tool that blasts messages from your personal WhatsApp. It works for a week, then the number gets restricted, usually right before a big sale. There is a better way that WhatsApp actually allows.",
      },
      { type: "h2", text: "Why numbers get blocked" },
      {
        type: "p",
        text: "WhatsApp watches for spam signals: lots of messages to people who don't have your number saved, many people blocking or reporting you, and identical messages sent at machine speed from a normal app. Unofficial bulk senders trigger all three. The official WhatsApp Business Platform is designed for sending at scale, with rules that keep messages wanted.",
      },
      { type: "h2", text: "The official way, step by step" },
      {
        type: "ol",
        items: [
          "Get on the WhatsApp Business API through a provider such as NeuraMsg, and verify your business with Meta.",
          "Clean your sheet: one phone number per row with the country code (for India, 91 followed by the 10-digit number), plus any columns you want in the message, like name or order ID.",
          "Keep only people who opted in: customers who gave you their number and agreed to receive WhatsApp updates from you.",
          "Create a message template, for example: “Hi {{1}}, your order {{2}} is ready for pickup.” Submit it to Meta for approval.",
          "Upload the sheet, match columns to the template's variables, and schedule the send.",
          "Track delivered, read and replied, and follow up personally with people who replied.",
        ],
      },
      { type: "h2", text: "Habits that keep your quality rating high" },
      {
        type: "ul",
        items: [
          "Send to people who expect to hear from you. Opt-in is a rule, and it's also your best protection against blocks.",
          "Make every message useful: an order update, a reminder, an offer that fits the person.",
          "Personalise with the customer's name and relevant details instead of sending one generic blast.",
          "Make it easy to stop: include a way to opt out, and honour it immediately.",
          "Don't send the same promotion three times in a week.",
        ],
      },
      { type: "h2", text: "How many messages can you send?" },
      {
        type: "p",
        text: "Meta gives each business a daily messaging limit: how many different customers you can start conversations with in a rolling 24 hours. New accounts start with a lower limit and move up as they send good-quality messages to more people. A good tool shows your current limit and paces large broadcasts so you never hit a wall halfway through.",
      },
      {
        type: "note",
        text: "Meta's exact limits and tiers change from time to time. Check Meta's WhatsApp Business Platform documentation for the current numbers.",
      },
      {
        type: "p",
        text: "NeuraMsg turns this whole process into one screen: upload the Excel file, pick the template, map columns, schedule. If you'd like to see it with your own list, message us on WhatsApp for a demo.",
      },
    ],
  },
  {
    slug: "whatsapp-api-pricing-india",
    title: "WhatsApp API pricing in India explained: what Meta charges per message",
    metaTitle: "WhatsApp API Pricing in India Explained (2026)",
    description:
      "How Meta charges for WhatsApp Business API messages in India: marketing, utility and authentication templates, the free 24-hour window, and how to estimate costs.",
    keyword: "whatsapp api pricing india",
    date: "2026-12-21",
    readMins: 5,
    cover: { src: "/images/stock/developer-headphones.jpg", alt: "A person working on a laptop with headphones on" },
    body: [
      {
        type: "p",
        text: "When you use the WhatsApp Business API, there are two separate costs: what Meta charges for certain messages, and what your software provider charges for the tool. Mixing them up is the most common reason people get surprised by a bill. Here's how the Meta side works.",
      },
      { type: "h2", text: "Meta charges per template message" },
      {
        type: "p",
        text: "Meta bills businesses for template messages that are delivered, with a different rate for each template category. The rate also depends on the recipient's country, so messages to Indian numbers use India's rates.",
      },
      {
        type: "table",
        head: ["Category", "What it's for", "Example"],
        rows: [
          ["Marketing", "Offers, announcements, re-engagement", "“Diwali sale: 20% off till Sunday”"],
          ["Utility", "Updates about something the customer already did", "“Your order #1043 has shipped”"],
          ["Authentication", "One-time passwords", "“Your login code is 482913”"],
        ],
      },
      {
        type: "p",
        text: "Marketing templates cost the most, authentication the least. Meta decides a template's category when it reviews it, so write utility messages that are really about an existing order or booking, without sneaking a promotion in.",
      },
      { type: "h2", text: "The free 24-hour window" },
      {
        type: "p",
        text: "When a customer messages you, a 24-hour customer service window opens. Inside that window, your normal replies are free, and you don't need a template. That's why chatbots and quick team replies are so cost-effective: most of a support conversation costs nothing in Meta charges.",
      },
      { type: "h2", text: "How to estimate your monthly cost" },
      {
        type: "ol",
        items: [
          "Count the template messages you'll send in a month, by category. For example: 4 marketing broadcasts to 2,000 people = 8,000 marketing messages.",
          "Multiply each count by Meta's current India rate for that category.",
          "Add your software plan.",
          "Remember that replies inside the 24-hour window add no Meta charges.",
        ],
      },
      {
        type: "note",
        text: "Meta updates its rates and rules from time to time. Always check Meta's official WhatsApp Business Platform pricing page for current India rates before budgeting.",
      },
      { type: "h2", text: "How NeuraMsg handles it" },
      {
        type: "p",
        text: "Before every broadcast, NeuraMsg shows how many messages will go out, their category and the estimated Meta charge, so you know the cost before you hit send. Message us on WhatsApp and we'll help you estimate costs for your own campaigns.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
