import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/shared/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service | NeuraMsg",
  description:
    "The terms for using NeuraMsg, including acceptable use of WhatsApp and Instagram messaging, opt-in rules, payments and account responsibilities.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      path="/terms"
      intro="These terms are the agreement between you and NeuraMsg when you use our website and software. By creating an account or using NeuraMsg, you agree to them."
    >
      <h2>1. The service</h2>
      <p>
        NeuraMsg is software that helps businesses send and receive messages on WhatsApp, Instagram, SMS and email, build
        automated replies, and manage conversations as a team. Features may change as we improve the product.
      </p>

      <h2>2. Your account</h2>
      <ul>
        <li>You must be at least 18 and authorised to act for the business you register.</li>
        <li>Keep your login details safe. You are responsible for what happens under your account and your team’s logins.</li>
        <li>Give us accurate business details. Meta may ask for business verification before some features work.</li>
      </ul>

      <h2>3. Meta platforms</h2>
      <p>
        WhatsApp and Instagram features run on Meta’s platforms. By using them you also agree to Meta’s terms, including
        the WhatsApp Business Terms of Service and the WhatsApp Business Messaging and Commerce Policies. Meta controls
        message template approval, messaging limits, quality ratings, pricing for its messages, and account
        restrictions. NeuraMsg is not responsible for decisions Meta makes about your accounts.
      </p>

      <h2>4. Acceptable use</h2>
      <p>You agree that you will:</p>
      <ul>
        <li>Only message people who have given you permission (opt-in) to contact them on that channel.</li>
        <li>Honour opt-out requests promptly.</li>
        <li>Not send spam, misleading content, or anything illegal, harmful, hateful or infringing.</li>
        <li>Not sell or promote goods and services that Meta’s commerce policies prohibit.</li>
        <li>Not attempt to break, overload or reverse-engineer the service.</li>
      </ul>
      <p>We may suspend accounts that break these rules or put the platform or other customers at risk.</p>

      <h2>5. Your data</h2>
      <p>
        You own your contacts, messages and content. You give us permission to process them only to provide the service.
        Our <Link href="/privacy">privacy policy</Link> explains how we handle personal data.
      </p>

      <h2>6. Fees and payment</h2>
      <ul>
        <li>Plans are billed in advance, monthly or as agreed, in Indian rupees, plus applicable taxes such as GST.</li>
        <li>
          Meta charges for WhatsApp template messages are separate from NeuraMsg plan fees and are shown before you send.
        </li>
        <li>
          Refunds are covered by our <Link href="/refund-policy">refund and cancellation policy</Link>.
        </li>
      </ul>

      <h2>7. Availability</h2>
      <p>
        We work to keep NeuraMsg available and fast, but we do not guarantee uninterrupted service. Planned maintenance
        will be announced in advance where possible. Delivery of messages also depends on Meta, carriers and the
        recipient’s device.
      </p>

      <h2>8. Liability</h2>
      <p>
        To the extent the law allows, NeuraMsg is not liable for indirect or consequential losses, such as lost profits or
        lost data. Our total liability for any claim is limited to the fees you paid us in the three months before the
        claim.
      </p>

      <h2>9. Ending the agreement</h2>
      <p>
        You can cancel at any time. We may end or suspend the service for serious or repeated breaches of these terms. On
        request, we will help you export your data before your account is closed.
      </p>

      <h2>10. Changes to these terms</h2>
      <p>We may update these terms. We will post changes here and notify account owners of significant changes.</p>

      <h2>11. Law and disputes</h2>
      <p>These terms are governed by the laws of India. We will first try to resolve any dispute through good-faith discussion.</p>

      <h2>12. Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
