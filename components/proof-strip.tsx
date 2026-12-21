/**
 * ProofStrip — real proof instead of vanity numbers.
 *
 * The old Quick Facts / hero stats ("3+ Projects", "1+ Happy
 * Clients") undersold the work, so they are hidden until the
 * numbers are genuinely strong (see SHOW_QUICK_FACTS in
 * views/about/About.tsx). What shows instead is verifiable:
 * a live store, open-source templates, production backend
 * patterns, and availability. Edit the items here — both the
 * About strip and the hero slot read from this list.
 */

type ProofItem = {
  title: string;
  label: string;
  href?: string;
};

const PROOF_ITEMS: ProofItem[] = [
  {
    title: "Live storefront",
    label: "Clothing e-commerce, end to end",
    href: "https://al-ucaaz.vercel.app",
  },
  {
    title: "2 backend templates",
    label: "Open source on GitHub",
    href: "https://github.com/Murtuza-Ahmed",
  },
  {
    title: "Auth + RBAC",
    label: "Production backend patterns",
  },
  {
    title: "Karachi → worldwide",
    label: "Open to freelance projects",
  },
];

function ProofTitle({ item, className }: { item: ProofItem; className: string }) {
  if (!item.href) {
    return <span className={className}>{item.title}</span>;
  }
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${className} group/proof inline-flex items-baseline gap-1.5 transition-colors hover:text-forge-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forge-amber`}
    >
      {item.title}
      <span
        aria-hidden="true"
        className="font-mono text-sm text-forge-amber transition-transform group-hover/proof:-translate-y-0.5 group-hover/proof:translate-x-0.5 motion-reduce:transition-none"
      >
        ↗
      </span>
    </a>
  );
}

/** Full-width strip for /about, where the Quick Facts row used to sit. */
export function ProofStrip() {
  return (
    <div className="mt-12 border-y border-forge-line py-2">
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {PROOF_ITEMS.map((item) => (
          <li key={item.title} className="px-1 py-4 lg:px-5 lg:first:pl-1">
            <span aria-hidden="true" className="font-mono text-forge-amber">
              ▸{" "}
            </span>
            <ProofTitle
              item={item}
              className="font-display text-lg font-semibold text-foreground"
            />
            <p className="mt-1.5 pl-5 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-forge-mute">
              {item.label}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Hero slot — same three-column rhythm and dividers as the old
 * stats row, but with proof instead of small numbers.
 */
export function HeroProof() {
  const items = [PROOF_ITEMS[0], PROOF_ITEMS[1], PROOF_ITEMS[3]];
  return (
    <div className="forge-stats mt-14">
      {items.map((item) => (
        <div key={item.title} className="forge-stat">
          <ProofTitle
            item={item}
            className="font-display text-[1.35rem] font-bold leading-snug text-foreground"
          />
          <div className="forge-stat-label">{item.label}</div>
        </div>
      ))}
    </div>
  );
}
