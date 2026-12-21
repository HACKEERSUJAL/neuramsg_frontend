import type { Metadata } from "next";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/shared/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Refund and Cancellation Policy | NeuraMsg",
  description:
    "How cancellations and refunds work for NeuraMsg plans, including Meta message charges, plan changes and how to request a refund.",
  path: "/refund-policy",
});

export default function RefundPage() {
  return (
    <LegalPage
      title="Refund and cancellation policy"
      path="/refund-policy"
      intro="We want you to stay because NeuraMsg works for you, not because leaving is hard. Here is how cancellations and refunds work."
    >
      <h2>Cancelling your plan</h2>
      <ul>
        <li>You can cancel at any time from your account settings or by writing to us.</li>
        <li>Your plan stays active until the end of the period you have already paid for. It will not renew after that.</li>
        <li>You can export your contacts and reports before the period ends.</li>
      </ul>

      <h2>Refunds on plan fees</h2>
      <ul>
        <li>
          <strong>First payment:</strong> if NeuraMsg isn’t right for you, ask for a refund within 7 days of your first
          payment and we will refund the plan fee in full.
        </li>
        <li>
          <strong>Renewals:</strong> renewal payments are not refundable once the new period has started, except where the
          law requires it.
        </li>
        <li>
          <strong>Service problems:</strong> if a fault on our side kept you from using NeuraMsg for an extended time, write
          to us and we will offer a fair credit or refund.
        </li>
      </ul>

      <h2>Meta message charges</h2>
      <p>
        Charges for WhatsApp messages that have already been sent are passed on to Meta and cannot be refunded by NeuraMsg.
        Any unused prepaid message balance is refunded when you close your account.
      </p>

      <h2>How refunds are paid</h2>
      <p>
        Approved refunds go back to the original payment method within 7–10 working days. Your bank may take a few extra
        days to show it.
      </p>

      <h2>How to ask</h2>
      <p>
        Email <a href={`mailto:${site.email}`}>{site.email}</a> or message us on WhatsApp at {site.whatsapp.display} with
        your registered business name and payment date.
      </p>
    </LegalPage>
  );
}
