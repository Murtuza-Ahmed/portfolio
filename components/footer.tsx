"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const FALLBACK_NAME = "Murtuza Ahmed";
const FALLBACK_SOCIALS = {
  github: "https://github.com/Murtuza-Ahmed",
  linkedin: "https://www.linkedin.com/in/murtuza-ahmed-36012628b/",
  twitter: "https://x.com/MurtuzaAhm87472",
  email: "murtuza.programmer@gmail.com",
};

/** Site name without any "|" suffix, e.g. "Murtuza Ahmed". */
function cleanName(siteName: string): string {
  return siteName.split("|")[0]?.trim() || FALLBACK_NAME;
}

/** First word of the clean name, for the `< Name />` brand mark. */
function brandWord(siteName: string): string {
  return cleanName(siteName).split(/\s+/)[0] || "Murtuza";
}

export function Footer() {
  const [siteName, setSiteName] = useState(FALLBACK_NAME);
  const [socials, setSocials] = useState(FALLBACK_SOCIALS);

  // Social links + brand come from site settings so the admin can change
  // them without a code deploy. Hardcoded fallbacks keep the footer working
  // when settings are missing.
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch("/api/public/settings");
        const data = await res.json();
        const s = data?.data;
        if (!s) return;
        if (typeof s.siteName === "string" && s.siteName.trim()) {
          setSiteName(s.siteName.trim());
        }
        if (typeof s.contactEmail === "string" && s.contactEmail.trim()) {
          setSocials((prev) => ({ ...prev, email: s.contactEmail.trim() }));
        }
        if (s.socialLinks && typeof s.socialLinks === "object") {
          setSocials((prev) => ({
            ...prev,
            github: s.socialLinks.github?.trim() || prev.github,
            linkedin: s.socialLinks.linkedin?.trim() || prev.linkedin,
            twitter: s.socialLinks.twitter?.trim() || prev.twitter,
          }));
        }
      } catch (error) {
        console.error("Failed to fetch site settings:", error);
      }
    };

    fetchSettings();
  }, []);

  const socialLinks = [
    { name: "GitHub", href: socials.github },
    { name: "LinkedIn", href: socials.linkedin },
    { name: "Twitter", href: socials.twitter },
  ];

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Work", href: "/projects" },
    { name: "Lab", href: "/#lab" },
    { name: "About", href: "/about" },
    { name: "Resume", href: "/resume" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className="lg:justify-evenly lg:min-w-full border-t border-forge-line bg-white dark:bg-[#050505]">
      <div className="container lg:max-w-full px-4 py-10">
        <div className="flex flex-col items-center justify-between space-y-6 md:flex-row md:space-y-0">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <span className="font-mono text-base font-bold tracking-tight text-foreground">
              <span aria-hidden="true" className="text-forge-amber">
                {"<"}
              </span>
              <span className="mx-1.5">{brandWord(siteName)}</span>
              <span aria-hidden="true" className="text-forge-amber">
                {"/>"}
              </span>
            </span>
            <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.2em] text-forge-mute">
              © {new Date().getFullYear()} {cleanName(siteName)}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {socialLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-baseline gap-1 font-mono text-sm font-semibold text-forge-mute transition-colors hover:text-forge-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forge-amber"
                aria-label={`${link.name} (opens in a new tab)`}
              >
                {link.name}
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 self-center text-forge-amber transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                />
              </Link>
            ))}
          </div>
        </div>

        <hr className="forge-divider my-6" />

        <nav
          aria-label="Footer"
          className="flex flex-col items-center justify-between gap-4 font-mono text-[0.7rem] font-medium uppercase tracking-[0.2em] text-forge-mute md:flex-row"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="transition-colors hover:text-forge-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forge-amber"
              >
                {link.name}{" "}
                <span aria-hidden="true" className="text-forge-amber">
                  {"/>"}
                </span>
              </Link>
            ))}
          </div>
          <a
            href={`mailto:${socials.email}`}
            className="normal-case tracking-normal transition-colors hover:text-forge-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forge-amber"
            aria-label={`Email me at ${socials.email}`}
          >
            {socials.email}
          </a>
        </nav>
      </div>
    </footer>
  );
}
