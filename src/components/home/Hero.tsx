import { ArrowDown, Check, Mail, MessageSquareText } from "lucide-react";
import { HeroChat } from "@/components/mockups/HeroChat";
import { InstagramIcon, LogoSymbol, WhatsAppIcon } from "@/components/ui/Brand";
import { AutoVideo } from "@/components/ui/AutoVideo";
import { WhatsAppButton } from "@/components/ui/Button";
import { HeroHeadline } from "./HeroHeadline";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <LogoSymbol className="pointer-events-none absolute -right-[18%] top-[6%] hidden w-[62vw] max-w-[900px] text-ink/[0.035] lg:block" />

      <div className="container-x relative grid items-center gap-12 pb-16 pt-10 md:pt-16 lg:min-h-[calc(100svh-var(--header-h)-32px)] lg:grid-cols-12 lg:gap-8 lg:pb-20">
        <div className="lg:col-span-7">
          <p className="mb-7 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-1.5 pr-4 shadow-1 ring-1 ring-line">
            <span aria-hidden className="flex -space-x-2">
              <span className="grid size-7 place-items-center rounded-full bg-[#25D366] text-white ring-2 ring-white"><WhatsAppIcon className="size-4" /></span>
              <span className="grid size-7 place-items-center rounded-full bg-gradient-to-tr from-[#F9A825] via-[#E1306C] to-[#833AB4] text-white ring-2 ring-white"><InstagramIcon className="size-3.5" /></span>
              <span className="grid size-7 place-items-center rounded-full bg-ink text-white ring-2 ring-white"><MessageSquareText className="size-3.5" /></span>
              <span className="grid size-7 place-items-center rounded-full bg-vermilion-strong text-white ring-2 ring-white"><Mail className="size-3.5" /></span>
            </span>
            <span className="text-[13px] font-semibold leading-tight">
              WhatsApp, Instagram, SMS &amp; email<span className="hidden sm:inline"> in one inbox</span>
            </span>
          </p>

          <HeroHeadline />

          <p className="lead mt-7 max-w-[46ch] text-muted">
            Send offers to your whole Excel list, let a chatbot answer the usual questions, and handle every reply from
            one shared inbox. Built on the official WhatsApp Business Platform.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppButton className="w-full sm:w-auto" />
            <a
              href="#how-it-works"
              className="group inline-flex h-[56px] items-center justify-center gap-2 rounded-full border-[1.5px] border-ink px-6 font-semibold transition-colors hover:bg-ink hover:text-paper"
            >
              See how it works
              <ArrowDown aria-hidden className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[12px] text-muted">
            {["Free onboarding call", "No card needed", "Official WhatsApp API"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check aria-hidden className="size-3.5 text-leaf" strokeWidth={3} />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
          <p className="sr-only">
            Example: a broadcast offer arrives, the customer taps Check price, the chatbot replies with the price list, and
            the chat is assigned to a salesperson.
          </p>
          <div aria-hidden className="relative flex w-full max-w-[560px] justify-center md:justify-start">
            <div className="glow-drift pointer-events-none absolute -inset-16 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(239_61_35/0.2),transparent)]" />
            <div className="absolute inset-x-0 bottom-10 top-14 overflow-hidden rounded-[32px] bg-night shadow-3 md:inset-x-auto md:bottom-6 md:right-0 md:top-6 md:w-[72%]">
              <AutoVideo name="hero-whatsapp-reply" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-night/75 via-night/10 to-night/20" />
              <p className="absolute bottom-5 right-5 hidden max-w-[16ch] text-right font-mono text-[11px] uppercase leading-relaxed tracking-wider text-white/80 md:block">
                Replies from one inbox, on any phone
              </p>
            </div>
            <div className="relative z-10 -rotate-2 transition-transform duration-500 hover:rotate-0">
              <HeroChat />
            </div>
            <div className="absolute -left-16 top-24 z-20 hidden rounded-2xl bg-white px-4 py-3 shadow-2 ring-1 ring-line md:block">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Broadcast sent</p>
              <p className="text-[15px] font-semibold">1,248 contacts</p>
              <p className="font-mono text-[10px] text-leaf">● Delivering · Preview</p>
            </div>
            <div className="absolute -right-4 bottom-24 z-20 hidden rounded-2xl bg-ink px-4 py-3 text-paper shadow-2 md:block xl:-right-12">
              <p className="font-mono text-[10px] uppercase tracking-wider text-on-night-muted">New lead</p>
              <p className="text-[14px] font-semibold">Assigned to Priya</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
