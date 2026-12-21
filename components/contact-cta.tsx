"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ForgeReveal } from "@/components/forge";

const FALLBACK_EMAIL = "murtuza.programmer@gmail.com";

/**
 * Shared contact call-to-action — Yasio-style language: mono `Contact />`
 * label, one big left-aligned sentence, the email itself as the hero link.
 * Used on Home and About so both end the same way. Email comes from site
 * settings (admin-editable) with a hardcoded fallback.
 */
export function ContactCta({
  secondaryHref = "/resume",
  secondaryLabel = "View resume",
}: {
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  const [email, setEmail] = useState(FALLBACK_EMAIL);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch("/api/public/settings");
        const data = await res.json();
        const s = data?.data;
        if (typeof s?.contactEmail === "string" && s.contactEmail.trim()) {
          setEmail(s.contactEmail.trim());
        }
      } catch (error) {
        console.error("Failed to fetch site settings:", error);
      }
    };

    fetchSettings();
  }, []);

  return (
    <section id="contact" className="scroll-mt-20 border-t border-forge-line">
      <div className="forge-section">
        <ForgeReveal>
          <p className="font-mono text-sm font-semibold text-forge-mute">
            Contact{" "}
            <span aria-hidden="true" className="text-forge-amber">
              {"/>"}
            </span>
          </p>

          <h2 className="forge-h2 mt-6 max-w-3xl">
            Tell me about your store.
          </h2>

          <p className="forge-lead mt-5 max-w-2xl">
            I build online stores for small brands — storefront, backend and
            admin, end to end. Open to freelance projects.
          </p>

          <a
            href={`mailto:${email}`}
            className="group mt-10 inline-flex max-w-full items-baseline gap-2 font-display text-2xl font-bold tracking-tight text-foreground transition-colors hover:text-forge-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forge-amber sm:text-4xl"
            aria-label={`Email me at ${email}`}
          >
            <span className="break-all underline decoration-forge-amber/50 decoration-2 underline-offset-8 group-hover:decoration-forge-amber">
              {email}
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-6 w-6 shrink-0 self-center text-forge-amber transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
            />
          </a>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/contact" className="forge-btn-primary">
              Start a project
            </Link>
            <Link href={secondaryHref} className="forge-btn-ghost">
              {secondaryLabel}
            </Link>
          </div>
        </ForgeReveal>
      </div>
    </section>
  );
}
