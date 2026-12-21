/**
 * Single source of truth for NeuraMsg business details.
 * Company/legal details are pending from the founder: leave them null until supplied;
 * components hide anything that is null.
 */
export const site = {
  name: "NeuraMsg",
  url: "https://neuramsg.com",
  tagline: "Every customer conversation, answered.",
  description:
    "Send WhatsApp broadcasts from Excel, build no-code chatbots and reply to every customer from one team inbox. Built on the official WhatsApp API.",
  locale: "en_IN",

  whatsapp: {
    /** International format, no + or spaces */
    number: "919274242338",
    display: "+91 92742 42338",
  },
  email: "contact@neuramsg.com",
  social: {
    instagram: "https://www.instagram.com/neuramsg/",
    facebook: "https://www.facebook.com/profile.php?id=61597619619945",
  },

  /** [NEED] founder to supply */
  legal: {
    entityName: null as string | null,
    address: null as string | null,
    grievanceOfficer: null as string | null,
  },

  /** Used for "Last updated" on legal pages */
  legalUpdated: "21 December 2026",
} as const;

export type DemoIntent = "demo" | "pricing" | "plan" | "question";

function prefill(intent: DemoIntent, plan?: string) {
  switch (intent) {
    case "pricing":
      return "Hi NeuraMsg, I'd like to know your early-access pricing. My business: ";
    case "plan":
      return `Hi NeuraMsg, I'm interested in the ${plan ?? ""} plan. My business: `;
    case "question":
      return "Hi NeuraMsg, I have a question: ";
    default:
      return "Hi NeuraMsg, I'd like a demo. My business: ";
  }
}

/** wa.me link with a prefilled message */
export function whatsappLink(intent: DemoIntent = "demo", plan?: string) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(prefill(intent, plan))}`;
}
