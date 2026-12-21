import type { Metadata } from "next";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/shared/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Data Deletion Instructions | NeuraMsg",
  description:
    "How to delete your data from NeuraMsg, including data connected through Facebook, WhatsApp and Instagram, and how long deletion takes.",
  path: "/data-deletion",
});

export default function DataDeletionPage() {
  return (
    <LegalPage
      title="Data deletion instructions"
      path="/data-deletion"
      intro="You can ask us to delete your data at any time. This page explains how, including data connected through Facebook, WhatsApp and Instagram."
    >
      <h2>If you are a NeuraMsg customer (a business)</h2>
      <ol>
        <li>
          Email <a href={`mailto:${site.email}`}>{site.email}</a> from your registered email address with the subject
          “Delete my data”.
        </li>
        <li>Tell us your business name and the phone number or Instagram account you connected.</li>
        <li>
          We will confirm your request, delete your account, contacts, conversations and connected account tokens, and
          send you a confirmation once it’s done.
        </li>
      </ol>
      <p>
        We complete deletion within 30 days. Records we must keep by law (for example, invoices for tax purposes) are kept
        only for the period the law requires and are not used for anything else.
      </p>

      <h2>Removing NeuraMsg from Facebook or Instagram</h2>
      <ol>
        <li>
          On Facebook: go to <strong>Settings &amp; privacy → Settings → Business integrations</strong> (or{" "}
          <strong>Apps and websites</strong>), find NeuraMsg and select <strong>Remove</strong>.
        </li>
        <li>
          On Instagram: go to <strong>Settings → Website permissions → Apps and websites</strong>, find NeuraMsg and select{" "}
          <strong>Remove</strong>.
        </li>
        <li>
          Removing the app stops our access. To also delete the data we already hold, send the email described above.
        </li>
      </ol>

      <h2>If you are a customer of a business that uses NeuraMsg</h2>
      <p>
        The business you messaged controls your conversation data. Please ask that business to delete it. You can also
        write to us at <a href={`mailto:${site.email}`}>{site.email}</a> with the business name and your phone number, and
        we will pass your request on and help them complete it.
      </p>
    </LegalPage>
  );
}
