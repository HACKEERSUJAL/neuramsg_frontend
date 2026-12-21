import type { VignetteKey } from "./solutions";

export const industries = [
  "D2C brands",
  "Real estate",
  "Coaching & education",
  "Clinics & labs",
  "Salons",
  "Travel",
  "Retail stores",
  "Agencies",
];

export const problems = [
  {
    title: "Slow replies cost sales.",
    body: "A lead who waits two hours has already asked your competitor.",
    unread: 3,
  },
  {
    title: "Broadcasts get numbers blocked.",
    body: "Forwarding offers one by one from the WhatsApp app is slow, and enough reports can get the number banned.",
    unread: 7,
  },
  {
    title: "Chats live on personal phones.",
    body: "When a staff member leaves, their customer conversations leave too.",
    unread: 12,
  },
  {
    title: "No idea what's working.",
    body: "Who read the offer? Who replied? Who bought? Nobody knows.",
    unread: 24,
  },
];

export const steps = [
  {
    title: "Connect your number",
    body: "Link WhatsApp Business through Meta's signup in a few clicks. We help with verification.",
  },
  {
    title: "Import your contacts",
    body: "Upload Excel or CSV. Add tags like “Diwali buyers” or “Site visit done”.",
  },
  {
    title: "Build your first flow",
    body: "Pick a ready-made chatbot for FAQs, lead capture or appointments, then edit it.",
  },
  {
    title: "Send and reply",
    body: "Broadcast a template, watch replies come into the team inbox, and assign each chat to the right person.",
  },
];

export type FeatureRow = {
  label: string;
  title: string;
  body: string;
  bullets: string[];
  vignette: VignetteKey;
  photo?: { src: string; alt: string };
  href: string;
};

export const featureRows: FeatureRow[] = [
  {
    label: "Bulk broadcasts",
    title: "Send to 5,000 contacts from one Excel sheet.",
    body: "Upload your list, choose a Meta-approved template and match columns to the blanks: name, order number, due date. Schedule it for 10 am tomorrow. See who received, read and replied.",
    bullets: ["Excel and CSV upload", "Personalised variables", "Scheduling", "Read and reply reports", "Opt-out handling"],
    vignette: "broadcast",
    photo: { src: "/images/stock/clothes-rack.jpg", alt: "Colourful kurtas on a clothing rack, ready for a festive sale" },
    href: "/solutions/bulk-whatsapp-broadcast",
  },
  {
    label: "No-code chatbot builder",
    title: "Answer the same question once. Forever.",
    body: "Drag in buttons, lists, questions and conditions. When someone types “price” or taps “Book visit”, the flow handles it, and hands over to a person when it should.",
    bullets: ["Keyword triggers", "Buttons and list menus", "Collect name, city, budget", "Business-hours logic", "Human handover"],
    vignette: "flow",
    href: "/solutions/whatsapp-chatbot",
  },
  {
    label: "Instagram automation",
    title: "Comment “PRICE” and get a DM in seconds.",
    body: "Turn reel comments into conversations. NeuraMsg replies to the comment and sends a DM with the link, price list or form, then brings the chat into your inbox.",
    bullets: ["Comment-to-DM", "Story reply automation", "DM keyword replies", "Same inbox as WhatsApp"],
    vignette: "instagram",
    photo: { src: "/images/stock/woman-sari-phone.jpg", alt: "A woman in a sari smiling while on her phone" },
    href: "/solutions/instagram-automation",
  },
  {
    label: "Shared team inbox",
    title: "Every chat in one place, with an owner.",
    body: "WhatsApp, Instagram, SMS and email land in one inbox. Assign chats, leave private notes, add labels, and see the full history with each customer, whoever answered last time.",
    bullets: ["Assignment and round-robin", "Internal notes", "Labels and filters", "Quick replies", "History stays with the business"],
    vignette: "inbox",
    photo: { src: "/images/stock/team-laptop-duo.jpg", alt: "Two colleagues working together on a laptop" },
    href: "/solutions/whatsapp-business-api",
  },
  {
    label: "Templates and analytics",
    title: "Know which message made money.",
    body: "Create templates and submit them to Meta from NeuraMsg. Track delivery, reads and replies per campaign, and see Meta charges before you hit send.",
    bullets: ["Template builder with preview", "Approval status", "Campaign reports", "Cost estimate before sending"],
    vignette: "analytics",
    href: "/features",
  },
];

export const useCases = [
  {
    title: "D2C & e-commerce",
    body: "Order updates, COD confirmation and festive offers on WhatsApp.",
    href: "/industries/ecommerce-d2c",
    src: "/images/stock/d2c-box-packing.jpg",
    alt: "A person packing a cardboard box for shipping",
  },
  {
    title: "Real estate",
    body: "Capture budget and location, share brochures, book site visits.",
    href: "/industries/real-estate",
    src: "/images/stock/man-smiling-phone.jpg",
    alt: "A smiling young man replying to a message on his phone",
  },
  {
    title: "Education & coaching",
    body: "Admission enquiries, fee reminders and class updates.",
    href: "/industries/education-coaching",
    src: "/images/stock/student-laptop.jpg",
    alt: "A young woman studying on her laptop on a park bench",
  },
  {
    title: "Clinics & labs",
    body: "Appointment booking, reminders and report-ready alerts.",
    href: "/industries/clinics-healthcare",
    src: "/images/stock/doctor-red-coat.jpg",
    alt: "A smiling doctor in a white coat with a stethoscope",
  },
  {
    title: "Agencies",
    body: "Run WhatsApp and Instagram for many clients from one login.",
    href: "/industries/marketing-agencies",
    src: "/images/stock/founder-desk.jpg",
    alt: "A businesswoman at her office desk with a laptop",
  },
];

export const homeFaqs = [
  {
    q: "Will my WhatsApp number get banned?",
    a: "Numbers usually get blocked when they blast messages from the normal app and people report them. NeuraMsg uses the official WhatsApp Business Platform: you send Meta-approved templates to contacts who opted in, at a pace inside your daily messaging limit. Sending only to people who want your messages keeps your quality rating healthy.",
  },
  {
    q: "Can I use my existing WhatsApp number?",
    a: "Usually yes. Many businesses can connect a number they already use in the WhatsApp Business app and keep using the app alongside the API. Some numbers need to be moved over fully. We check which applies to you during setup.",
  },
  {
    q: "How do bulk messages from Excel work?",
    a: "Upload an Excel or CSV file with phone numbers and any details you want in the message. Pick an approved template, match columns to its variables, and send now or schedule. You get delivery, read and reply reports per contact.",
  },
  {
    q: "What does Meta charge for messages?",
    a: "Meta charges per template message, with different rates for marketing, utility and authentication messages. Customer service replies within 24 hours of the customer's last message are free. You see the estimated cost before every broadcast.",
  },
  {
    q: "Do I need coding skills to build a chatbot?",
    a: "No. You build flows by dragging blocks: messages, buttons, questions, conditions and handover to a person. Start from a ready-made template if you prefer.",
  },
  {
    q: "Does it work with Instagram?",
    a: "Yes. Connect your Instagram professional account to auto-reply to DMs, send a DM when someone comments a keyword, and handle Instagram chats in the same inbox as WhatsApp.",
  },
  {
    q: "What do I need to get started?",
    a: "A Facebook account, your business details for Meta verification, and a phone number for WhatsApp. Book a demo and we'll go through it together.",
  },
  {
    q: "Is my data safe?",
    a: "Your contacts and chats belong to you. We only use them to run your account, and you can export or delete them any time. See our privacy policy for details.",
  },
];
