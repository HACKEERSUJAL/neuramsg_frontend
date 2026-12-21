export type ChatLine = { from: "business" | "customer"; text: string; buttons?: string[] };

export type Industry = {
  slug: string;
  navLabel: string;
  navBlurb: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  video: string;
  photo: { src: string; alt: string };
  photo2: { src: string; alt: string };
  pains: { title: string; body: string }[];
  chatTitle: string;
  chat: ChatLine[];
  templates: { name: string; category: "Marketing" | "Utility"; body: string; button?: string }[];
  features: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
};

export const industryList: Industry[] = [
  {
    slug: "ecommerce-d2c",
    navLabel: "D2C & e-commerce",
    navBlurb: "COD checks, order updates, offers",
    metaTitle: "WhatsApp Automation for D2C & E-commerce | NeuraMsg",
    metaDescription:
      "Confirm COD orders, send shipping updates and run festive offers on WhatsApp. Bulk send from Excel, auto-reply with a chatbot, one team inbox.",
    eyebrow: "For D2C & e-commerce",
    h1: "Turn every order into a WhatsApp conversation.",
    lead: "Confirm cash-on-delivery orders before you ship, send tracking updates customers actually read, and bring back past buyers with offers that land in the chat they open first.",
    video: "d2c-packing",
    photo: { src: "/images/stock/industries-d2c-global.webp", alt: "A smiling small business owner checking an order on her phone while holding a tied shipping parcel" },
    photo2: { src: "/images/stock/delivery-bike.jpg", alt: "A delivery rider on a motorbike in city traffic" },
    pains: [
      { title: "Fake COD orders", body: "Parcels go out to buyers who never meant to pay, and come back as RTO costs." },
      { title: "“Where is my order?”", body: "The same tracking question arrives on DM, call and WhatsApp, all day." },
      { title: "Past buyers go quiet", body: "Email offers sit unopened, and SMS gets lost between OTPs." },
    ],
    chatTitle: "COD confirmation, handled by the chatbot",
    chat: [
      { from: "business", text: "Hi Ananya 👋 Your order #4821 (2 items, ₹1,349) is ready to ship. Please confirm cash on delivery.", buttons: ["Confirm order", "Cancel order"] },
      { from: "customer", text: "Confirm order" },
      { from: "business", text: "Thank you! It ships today. We'll send the tracking link here on WhatsApp." },
      { from: "customer", text: "Can I change the size of the kurta?" },
      { from: "business", text: "Sure, connecting you to our team now. Rahul will reply in this chat." },
    ],
    templates: [
      { name: "cod_confirmation", category: "Utility", body: "Hi {{1}}, your order {{2}} of {{3}} is ready. Confirm cash on delivery?", button: "Confirm order" },
      { name: "order_shipped", category: "Utility", body: "Good news {{1}}! Order {{2}} has shipped. Track it here: {{3}}", button: "Track order" },
      { name: "festive_offer", category: "Marketing", body: "{{1}}, our Diwali sale is live 🪔 Flat 20% off for past customers till Sunday.", button: "Shop now" },
    ],
    features: [
      { title: "Bulk send from your order sheet", body: "Export orders from your store, upload the Excel file and match columns to the template blanks." },
      { title: "Buttons that update the order", body: "Confirm, cancel or change address with one tap. Every answer is saved against the contact." },
      { title: "Hand over to a human", body: "Size changes and returns go to your support team in the shared inbox, with the full chat history." },
      { title: "Segments for offers", body: "Tag buyers by product, city or last order, then send the right offer to the right list." },
    ],
    faqs: [
      { q: "Can I connect NeuraMsg to my Shopify or WooCommerce store?", a: "Today you can import orders and contacts from Excel or CSV. Tell us your store platform on the demo call and we'll show you the fastest way to set up your flow." },
      { q: "Are order updates charged by Meta?", a: "Order and shipping updates use utility templates, which Meta charges at a lower rate than marketing messages. Replies within 24 hours of a customer's message are free. You see the estimate before every send." },
      { q: "Can customers reply to a broadcast?", a: "Yes. Replies arrive in the shared inbox, and you can route them to a chatbot flow or straight to a person." },
    ],
  },
  {
    slug: "real-estate",
    navLabel: "Real estate",
    navBlurb: "Qualify leads, share brochures, book visits",
    metaTitle: "WhatsApp Automation for Real Estate Leads | NeuraMsg",
    metaDescription:
      "Reply to property leads in seconds, collect budget and location, share brochures and book site visits on WhatsApp. Built for Indian brokers and builders.",
    eyebrow: "For real estate",
    h1: "Answer every property lead before your competitor does.",
    lead: "Leads from portals, ads and Instagram get an instant WhatsApp reply. The chatbot asks budget, location and BHK, sends the right brochure, and books the site visit for your sales team.",
    video: "real-estate-keys",
    photo: { src: "/images/stock/industries-real-estate-global.webp", alt: "A smiling property advisor in a blazer standing beside a high-rise city window" },
    photo2: { src: "/images/stock/mumbai-towers.jpg", alt: "Residential towers against a blue sky in Mumbai" },
    pains: [
      { title: "Leads go cold in hours", body: "A buyer fills three enquiry forms. The first one to call back usually wins." },
      { title: "Brochures sent one by one", body: "Your team forwards the same PDF, price sheet and location pin fifty times a day." },
      { title: "Site visits get forgotten", body: "No reminder, no directions, and the buyer doesn't show up on Sunday." },
    ],
    chatTitle: "Lead qualification on WhatsApp",
    chat: [
      { from: "customer", text: "Hi, I saw your ad for 2 BHK in Baner" },
      { from: "business", text: "Hi! Thanks for asking 🏡 What's your budget range?", buttons: ["Under ₹80L", "₹80L – 1.2Cr", "Above ₹1.2Cr"] },
      { from: "customer", text: "₹80L – 1.2Cr" },
      { from: "business", text: "Here's the brochure and floor plans 📄 Would you like to visit the sample flat?", buttons: ["Book site visit", "Talk to sales"] },
      { from: "customer", text: "Book site visit" },
    ],
    templates: [
      { name: "new_lead_welcome", category: "Utility", body: "Hi {{1}}, thanks for your interest in {{2}}. Here are the brochure and price list.", button: "View brochure" },
      { name: "site_visit_reminder", category: "Utility", body: "Reminder: your site visit at {{1}} is on {{2}} at {{3}}. Location: {{4}}", button: "Get directions" },
      { name: "new_launch", category: "Marketing", body: "{{1}}, a new tower at {{2}} opens for booking this weekend. Early prices for enquirers.", button: "Know more" },
    ],
    features: [
      { title: "Instant reply to every lead", body: "Click-to-WhatsApp ads and website buttons start a flow the second a buyer messages you." },
      { title: "Qualify with buttons", body: "Budget, location, BHK and timeline are collected as tappable options and saved to the contact." },
      { title: "Round-robin to your sales team", body: "Hot leads are assigned automatically, so no enquiry sits unread." },
      { title: "Reminders that cut no-shows", body: "Send visit reminders with the location pin the day before and on the morning." },
    ],
    faqs: [
      { q: "Can leads from property portals come into NeuraMsg?", a: "You can import leads from Excel or CSV and start a WhatsApp flow for them. If your portal sends leads to email or a sheet, we'll help you set up the simplest route on the demo call." },
      { q: "Can I send brochures and videos?", a: "Yes. WhatsApp supports PDFs, images, videos and location pins inside flows and templates." },
      { q: "Can several salespeople use one number?", a: "Yes. Everyone works from the shared inbox on one WhatsApp number, and each chat has an owner." },
    ],
  },
  {
    slug: "education-coaching",
    navLabel: "Education & coaching",
    navBlurb: "Admissions, fee reminders, class updates",
    metaTitle: "WhatsApp Automation for Coaching & Schools | NeuraMsg",
    metaDescription:
      "Answer admission enquiries, send fee reminders and share class updates on WhatsApp. Bulk messages from Excel, chatbot FAQs and one inbox for your team.",
    eyebrow: "For education & coaching",
    h1: "Admissions, fees and class updates, all on WhatsApp.",
    lead: "Parents and students already live on WhatsApp. Answer course and fee questions with a chatbot, send batch updates from an Excel sheet, and follow up on every admission enquiry.",
    video: "education-laptop",
    photo: { src: "/images/stock/industries-education-global.webp", alt: "A smiling educator in glasses working with a laptop and notebook in front of a chalkboard" },
    photo2: { src: "/images/stock/student-bench.jpg", alt: "A student with her backpack and laptop on a bench outside college" },
    pains: [
      { title: "Admission season overload", body: "Hundreds of parents ask the same fee and timing questions in the same week." },
      { title: "Fee follow-ups are awkward", body: "Staff call parents one by one, and payments still run late." },
      { title: "Groups get messy", body: "Class WhatsApp groups mix notices, doubts and spam, and numbers are exposed." },
    ],
    chatTitle: "Admission enquiry chatbot",
    chat: [
      { from: "customer", text: "What are the fees for the JEE batch?" },
      { from: "business", text: "Hi! 📚 Which class is the student in?", buttons: ["Class 11", "Class 12", "Dropper"] },
      { from: "customer", text: "Class 11" },
      { from: "business", text: "The 2-year JEE batch fee details and schedule are in this PDF. Want to book a free demo class?", buttons: ["Book demo class", "Call me back"] },
      { from: "customer", text: "Book demo class" },
    ],
    templates: [
      { name: "fee_reminder", category: "Utility", body: "Dear {{1}}, the fee of {{2}} for {{3}} is due on {{4}}. Pay online here:", button: "Pay fee" },
      { name: "class_update", category: "Utility", body: "Hi {{1}}, tomorrow's {{2}} class is moved to {{3}}. See you there!" },
      { name: "admissions_open", category: "Marketing", body: "Admissions for {{1}} are open 🎓 Limited seats in the morning batch.", button: "Enquire now" },
    ],
    features: [
      { title: "FAQ chatbot for admissions", body: "Fees, timings, syllabus and location answered instantly, day or night." },
      { title: "Batch messages from Excel", body: "Upload a class list and send personalised fee or result messages to each parent." },
      { title: "One-to-one, not groups", body: "Every parent gets a private chat. No exposed numbers, no group noise." },
      { title: "Counsellor handover", body: "Serious enquiries go to a counsellor in the shared inbox with the full chat." },
    ],
    faqs: [
      { q: "Can I send results or report cards?", a: "Yes. Use a utility template with the student's name and attach a PDF, or link to your portal." },
      { q: "Do parents need to opt in?", a: "Yes. WhatsApp requires opt-in before you message someone first. Collect it on your admission form or website; we'll show you simple ways to do it." },
      { q: "Can teachers reply from their own phones?", a: "Teachers log in to the shared inbox on web or mobile browser. Chats stay with the institute, not on personal phones." },
    ],
  },
  {
    slug: "clinics-healthcare",
    navLabel: "Clinics & labs",
    navBlurb: "Appointments, reminders, reports",
    metaTitle: "WhatsApp Appointment Booking for Clinics | NeuraMsg",
    metaDescription:
      "Let patients book appointments on WhatsApp, send reminders that cut no-shows and notify them when lab reports are ready. Simple setup for Indian clinics.",
    eyebrow: "For clinics & labs",
    h1: "Fewer phone calls. Fuller appointment books.",
    lead: "Patients book, reschedule and get reminders on WhatsApp. Your front desk handles the tricky questions from one inbox, and reports-ready alerts go out without anyone dialling.",
    video: "clinic-records",
    photo: { src: "/images/stock/industries-clinics-global.webp", alt: "A smiling doctor in a white coat wearing glasses and a teal stethoscope" },
    photo2: { src: "/images/stock/clinic-office.jpg", alt: "A bright, modern clinic consultation room" },
    pains: [
      { title: "The phone never stops", body: "Reception spends the morning answering timing and fee questions." },
      { title: "No-shows waste slots", body: "Patients forget appointments booked a week ago." },
      { title: "Report collection queues", body: "Patients call or visit just to ask if their report is ready." },
    ],
    chatTitle: "Appointment booking on WhatsApp",
    chat: [
      { from: "customer", text: "Hi, I want to book with Dr. Mehta" },
      { from: "business", text: "Hello! 🩺 Which day works for you?", buttons: ["Today", "Tomorrow", "Pick a date"] },
      { from: "customer", text: "Tomorrow" },
      { from: "business", text: "Available slots tomorrow:", buttons: ["10:30 am", "12:00 pm", "5:30 pm"] },
      { from: "customer", text: "5:30 pm" },
      { from: "business", text: "Booked ✅ Tomorrow, 5:30 pm with Dr. Mehta. We'll remind you 2 hours before." },
    ],
    templates: [
      { name: "appointment_reminder", category: "Utility", body: "Hi {{1}}, reminder of your appointment with {{2}} on {{3}} at {{4}}.", button: "Reschedule" },
      { name: "report_ready", category: "Utility", body: "Hi {{1}}, your {{2}} report is ready. Download it here or collect it from the lab.", button: "View report" },
      { name: "health_camp", category: "Marketing", body: "{{1}}, free health check-up camp this Sunday at our {{2}} branch. Book a slot:", button: "Book slot" },
    ],
    features: [
      { title: "Booking with buttons", body: "Doctor, day and slot picked with taps. No typing, no confusion." },
      { title: "Automatic reminders", body: "Send a reminder the day before and a few hours before every appointment." },
      { title: "Reports-ready alerts", body: "Notify patients the moment a report is uploaded, with a link or PDF." },
      { title: "Front desk inbox", body: "Every patient chat in one place, with notes and labels for your staff." },
    ],
    faqs: [
      { q: "Is it okay to send medical reports on WhatsApp?", a: "Many clinics share reports on WhatsApp with patient consent. Send them only to the patient's own number, and keep sensitive details in a secure link where possible." },
      { q: "Does it work with my clinic software?", a: "You can import appointments from Excel today. Tell us which software you use on the demo call and we'll suggest the simplest setup." },
      { q: "Can patients cancel or reschedule themselves?", a: "Yes. Reminders can include Reschedule and Cancel buttons that open a chatbot flow." },
    ],
  },
  {
    slug: "marketing-agencies",
    navLabel: "Agencies",
    navBlurb: "Run many client accounts from one login",
    metaTitle: "WhatsApp Marketing Platform for Agencies | NeuraMsg",
    metaDescription:
      "Manage WhatsApp and Instagram automation for all your clients from one login. Build chatbots, run broadcasts and report results. Made for Indian agencies.",
    eyebrow: "For agencies",
    h1: "One login for every client's WhatsApp and Instagram.",
    lead: "Set up chatbots, broadcasts and Instagram comment-to-DM for each client, switch between accounts in a click, and show them reports on what each campaign delivered.",
    video: "agency-team",
    photo: { src: "/images/stock/industries-agencies-global.webp", alt: "An agency director in glasses standing in a warm modern studio office with sticky notes and plants" },
    photo2: { src: "/images/stock/director-desk.jpg", alt: "An agency director at her desk with a laptop" },
    pains: [
      { title: "A different tool per client", body: "Logins, invoices and workarounds pile up across every account you run." },
      { title: "Clients ask for proof", body: "Screenshots of chats don't show what a campaign actually delivered." },
      { title: "Instagram leads slip away", body: "Reel comments asking for price never turn into conversations." },
    ],
    chatTitle: "Instagram comment-to-DM for a client",
    chat: [
      { from: "customer", text: "PRICE 🔥 (comment on reel)" },
      { from: "business", text: "Hey! Sent you the price list in DM 💌" },
      { from: "business", text: "Here's the full price list for the new collection. Want us to hold a size for you?", buttons: ["Yes, hold it", "See more"] },
      { from: "customer", text: "Yes, hold it" },
      { from: "business", text: "Done! Our team will message you to confirm in a few minutes." },
    ],
    templates: [
      { name: "client_offer", category: "Marketing", body: "Hi {{1}}, {{2}} has a weekend offer just for you: {{3}}", button: "Claim offer" },
      { name: "lead_followup", category: "Utility", body: "Hi {{1}}, thanks for your enquiry about {{2}}. Can we call you today?", button: "Yes, call me" },
      { name: "event_invite", category: "Marketing", body: "{{1}}, you're invited to {{2}} on {{3}} 🎉 Reserve your spot:", button: "Reserve" },
    ],
    features: [
      { title: "Workspaces per client", body: "Each client gets their own number, contacts, flows and team. Switch in one click." },
      { title: "Reusable flow templates", body: "Build a lead-capture or COD flow once and copy it to the next client." },
      { title: "Campaign reports", body: "Delivered, read and replied per broadcast, ready to share with the client." },
      { title: "Instagram + WhatsApp together", body: "Comment-to-DM, story replies and WhatsApp in the same inbox per client." },
    ],
    faqs: [
      { q: "Can my clients log in too?", a: "Yes. You can invite client team members to their own workspace, with access only to their account." },
      { q: "Is there agency pricing?", a: "Yes, we're setting up early-access agency plans. Message us on WhatsApp with how many clients you manage and we'll share the details." },
      { q: "Can I white-label NeuraMsg?", a: "Not yet. Tell us on the demo call if it matters to you; it helps us decide what to build next." },
    ],
  },
];

export function getIndustry(slug: string) {
  return industryList.find((i) => i.slug === slug);
}
