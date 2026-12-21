import Script from "next/script";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-TJBKGPVV";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim();

/**
 * Loads Google Tag Manager (GTM-TJBKGPVV by default, overridable via NEXT_PUBLIC_GTM_ID)
 * and initializes dataLayer/gtag. If NEXT_PUBLIC_GA_ID (G-XXXXXXXXXX) is also set separately,
 * loads GA4 config as well.
 */
export function GoogleAnalytics() {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`} strategy="afterInteractive" />
      <Script id="google-tag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());${GA_ID ? `\ngtag('config', ${JSON.stringify(GA_ID)}, { send_page_view: true });` : ""}`}
      </Script>
      {GA_ID ? (
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`} strategy="afterInteractive" />
      ) : null}
    </>
  );
}
