import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/shared/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | NeuraMsg",
  description:
    "How NeuraMsg collects, uses, stores and protects personal data, including data processed through the WhatsApp Business Platform and Instagram APIs.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      path="/privacy"
      intro="This policy explains what personal data NeuraMsg collects, why we collect it, and the choices you have. We wrote it in plain language. If anything is unclear, write to us."
    >
      <h2>1. Who we are</h2>
      <p>
        NeuraMsg (“NeuraMsg”, “we”, “us”) provides software that helps businesses send and receive messages on WhatsApp,
        Instagram, SMS and email. You can reach us at <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>2. Two kinds of data, two roles</h2>
      <ul>
        <li>
          <strong>Account data.</strong> When you visit our website, book a demo or create an account, we decide how your
          data is used. For this data, we are the data fiduciary (controller).
        </li>
        <li>
          <strong>Customer messaging data.</strong> When a business uses NeuraMsg to message its own customers, that
          business decides what data is processed and why. For this data, we act as a data processor on the business’s
          behalf, and the business’s own privacy policy applies to its customers.
        </li>
      </ul>

      <h2>3. What we collect</h2>
      <ul>
        <li>
          <strong>Contact details</strong> you share with us: name, business name, phone number, email address.
        </li>
        <li>
          <strong>Account and billing details</strong>: login details, team members you invite, plan and payment records.
          Card or UPI details are handled by our payment provider; we do not store full card numbers.
        </li>
        <li>
          <strong>Data from Meta platforms</strong>, when a business connects its accounts: WhatsApp Business Account and
          phone number details, message templates, Instagram professional account details, and the messages, media and
          contact details exchanged with that business’s customers.
        </li>
        <li>
          <strong>Contact lists</strong> a business uploads, for example from Excel or CSV files.
        </li>
        <li>
          <strong>Usage and device data</strong>: pages visited, browser type, IP address and similar technical data, used
          to keep the service secure and to improve it.
        </li>
      </ul>

      <h2>4. How we use it</h2>
      <ul>
        <li>To provide the service: sending and receiving messages, running chatbots, showing reports.</li>
        <li>To set up and support your account, including onboarding calls and replies to your questions.</li>
        <li>To bill you and keep records required by law.</li>
        <li>To keep the service secure, prevent abuse and spam, and comply with Meta’s platform policies.</li>
        <li>To tell you about product updates. You can opt out of marketing messages at any time.</li>
      </ul>
      <p>We do not sell personal data. We do not use customer messaging data to advertise to anyone.</p>

      <h2>5. Who we share it with</h2>
      <ul>
        <li>
          <strong>Meta Platforms</strong>, to deliver WhatsApp and Instagram messages. Meta’s processing is governed by
          its own terms and policies.
        </li>
        <li>
          <strong>Service providers</strong> who help us run NeuraMsg, such as cloud hosting, email delivery, payment
          processing and analytics, under contracts that limit their use of the data.
        </li>
        <li>
          <strong>Authorities</strong>, when the law requires it.
        </li>
      </ul>

      <h2>6. How long we keep it</h2>
      <p>
        We keep account data while your account is active and for as long as needed afterwards to meet legal, tax and
        accounting requirements. Businesses can delete their contacts and conversations at any time; deleted data is
        removed from our active systems and purged from backups on their normal cycle.
      </p>

      <h2>7. Security</h2>
      <p>
        Data is encrypted in transit (HTTPS/TLS). Access to production systems is limited to staff who need it. No system
        is perfectly secure, and if a breach affects your personal data we will notify you and the authorities as the law
        requires.
      </p>

      <h2>8. Your rights</h2>
      <p>
        Under India’s Digital Personal Data Protection Act, 2023 and other laws that apply to you, you can ask to access,
        correct or erase your personal data, withdraw consent, and nominate someone to exercise these rights for you. To
        make a request, email <a href={`mailto:${site.email}`}>{site.email}</a>. See our{" "}
        <Link href="/data-deletion">data deletion instructions</Link> for deleting data connected through Facebook or
        Instagram.
      </p>
      <p>
        If you are a customer of a business that uses NeuraMsg, please contact that business first; we will help them
        respond to your request.
      </p>

      <h2>9. Cookies</h2>
      <p>
        Our website uses essential cookies and local storage to work properly (for example, remembering that you
        dismissed a banner). If we add analytics or advertising cookies, we will update this policy and ask for consent
        where required.
      </p>

      <h2>10. Children</h2>
      <p>NeuraMsg is a business tool and is not meant for anyone under 18.</p>

      <h2>11. Changes</h2>
      <p>
        We will post any changes on this page and update the date at the top. For significant changes, we will notify
        account owners by email.
      </p>

      <h2>12. Contact and grievances</h2>
      <p>
        Questions or complaints about privacy: <a href={`mailto:${site.email}`}>{site.email}</a>. We aim to acknowledge
        requests within 72 hours and resolve them within 30 days.
      </p>
    </LegalPage>
  );
}
