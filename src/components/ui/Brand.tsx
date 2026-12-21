import { cn } from "@/lib/cn";

/**
 * NeuraMsg logo symbol, inlined so colour follows `currentColor`.
 * Path data from logos/NeuraMsg-Full-HD/03-Vector/NeuraMsg-Symbol.svg.
 */
export function LogoSymbol({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="18 180 384 368"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      fill="currentColor"
    >
      {title && <title>{title}</title>}
      <SymbolPaths />
    </svg>
  );
}

function SymbolPaths() {
  return (
    <>
      <path fillRule="evenodd" d="M62.1 303.7C79.3 234.5 141 183.5 214.3 183.5C250.8 183.5 284.6 195.9 312 216.1L392.2 198C396.6 197 399.3 201.1 396.6 204.6L353.7 260C368.2 284.4 376 308.4 376 332.5C376 387.6 335.1 416.4 296.8 389L171.7 298.6C134.8 271.9 96.5 276 66.1 307C64 309.1 61.4 307.3 62.1 303.7ZM141.65 259.3a10.35 10.35 0 0 1 20.7 0a10.35 10.35 0 0 1 -20.7 0ZM178.15 249.45a10.35 10.35 0 0 1 20.7 0v19.7a10.35 10.35 0 0 1 -20.7 0ZM214.65 233.75a10.35 10.35 0 0 1 20.7 0v51.1a10.35 10.35 0 0 1 -20.7 0ZM251.15 249.45a10.35 10.35 0 0 1 20.7 0v19.7a10.35 10.35 0 0 1 -20.7 0ZM287.65 259.3a10.35 10.35 0 0 1 20.7 0a10.35 10.35 0 0 1 -20.7 0Z" />
      <path transform="rotate(180 210 363.5)" d="M62.1 303.7C79.3 234.5 141 183.5 214.3 183.5C250.8 183.5 284.6 195.9 312 216.1L392.2 198C396.6 197 399.3 201.1 396.6 204.6L353.7 260C368.2 284.4 376 308.4 376 332.5C376 387.6 335.1 416.4 296.8 389L171.7 298.6C134.8 271.9 96.5 276 66.1 307C64 309.1 61.4 307.3 62.1 303.7Z" />
    </>
  );
}

/** Full wordmark from /public (keeps exact brand geometry). */
export function Logo({ className, white = false }: { className?: string; white?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={white ? "/brand/neuramsg-logo-white.svg" : "/brand/neuramsg-logo.svg"}
      alt="NeuraMsg"
      width={132}
      height={26}
      className={cn("h-[26px] w-auto", className)}
    />
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth={2}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3Z" />
    </svg>
  );
}

/** WhatsApp glyph (Simple Icons, CC0). Colour follows currentColor. */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}
