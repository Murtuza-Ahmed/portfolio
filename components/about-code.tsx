/**
 * AboutCode — code-style self-introduction, inspired by the class-based
 * About block on yasio.dev but in Midnight Forge colours and with
 * Murtuza's own facts. Skills come from the admin/DB list when the
 * caller has them; otherwise a stable core stack is shown. Nothing
 * here is invented: name, role, city, focus and current builds are
 * the real ones. Edit the facts in this file.
 */

const FALLBACK_SKILLS = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "MongoDB",
  "Tailwind CSS",
  "Docker",
  "Git",
];

type Token = { text: string; className?: string };

const kw = "text-forge-amber"; // keywords: class, constructor, return, this
const name = "font-semibold text-foreground"; // class / method names
const prop = "text-forge-body"; // property names
const str = "text-[#e3cf9e]"; // string literals — soft warm, no rainbow
const punct = "text-forge-mute"; // braces, dots, commas
const comment = "italic text-forge-mute";

function buildLines(skills: string[], compact: boolean): Token[][] {
  const shown = skills.slice(0, 12);
  const lines: Token[][] = [
    [
      { text: "class ", className: kw },
      { text: "MurtuzaAhmed", className: name },
      { text: " {", className: punct },
    ],
    [{ text: "  // Full-stack developer from Karachi, Pakistan.", className: comment }],
    [{ text: "  // I build online stores and the backends behind them.", className: comment }],
    [],
    [
      { text: "  constructor", className: name },
      { text: "() {", className: punct },
    ],
    [
      { text: "    this", className: kw },
      { text: ".", className: punct },
      { text: "name", className: prop },
      { text: " = ", className: punct },
      { text: "'Murtuza Ahmed'", className: str },
      { text: ";", className: punct },
    ],
    [
      { text: "    this", className: kw },
      { text: ".", className: punct },
      { text: "role", className: prop },
      { text: " = ", className: punct },
      { text: "'Full-Stack Developer'", className: str },
      { text: ";", className: punct },
    ],
    [
      { text: "    this", className: kw },
      { text: ".", className: punct },
      { text: "location", className: prop },
      { text: " = ", className: punct },
      { text: "'Karachi, Pakistan'", className: str },
      { text: ";", className: punct },
    ],
    [
      { text: "    this", className: kw },
      { text: ".", className: punct },
      { text: "focus", className: prop },
      { text: " = ", className: punct },
      { text: "'E-commerce for small brands'", className: str },
      { text: ";", className: punct },
    ],
    [
      { text: "    this", className: kw },
      { text: ".", className: punct },
      { text: "github", className: prop },
      { text: " = ", className: punct },
      { text: "'github.com/Murtuza-Ahmed'", className: str },
      { text: ";", className: punct },
    ],
    [
      { text: "    this", className: kw },
      { text: ".", className: punct },
      { text: "availability", className: prop },
      { text: " = ", className: punct },
      { text: "'Open to freelance projects'", className: str },
      { text: ";", className: punct },
    ],
    [{ text: "  }", className: punct }],
    [],
  ];

  if (!compact) {
    lines.push(
      [
        { text: "  currentlyBuilding", className: name },
        { text: "() {", className: punct },
      ],
      [
        { text: "    return", className: kw },
        { text: " [", className: punct },
      ],
      [{ text: "      'A clothing e-commerce store, end to end',", className: str }],
      [{ text: "      'Premium backend templates on GitHub',", className: str }],
      [{ text: "      'This portfolio — one phase at a time',", className: str }],
      [{ text: "    ];", className: punct }],
      [{ text: "  }", className: punct }],
      [],
    );
  }

  lines.push(
    [
      { text: "  skills", className: name },
      { text: "() {", className: punct },
    ],
    [
      { text: "    return", className: kw },
      { text: " [", className: punct },
    ],
  );
  // Two skills per line keeps the block compact on mobile.
  for (let i = 0; i < shown.length; i += 2) {
    const pair = shown.slice(i, i + 2);
    lines.push([
      { text: "      " },
      ...pair.flatMap((skill, j) => [
        { text: `'${skill}'`, className: str },
        { text: j < pair.length - 1 ? ", " : ",", className: punct },
      ]),
    ]);
  }
  lines.push(
    [{ text: "    ];", className: punct }],
    [{ text: "  }", className: punct }],
    [{ text: "}", className: punct }],
  );

  return lines;
}

export function AboutCode({
  skills,
  compact = false,
}: {
  /** Skill names from the admin/DB list; falls back to the core stack. */
  skills?: string[];
  /** Shorter block for the home teaser (no currentlyBuilding method). */
  compact?: boolean;
}) {
  const skillNames =
    skills && skills.length > 0 ? skills : FALLBACK_SKILLS;
  const lines = buildLines(skillNames, compact);

  const plainText = [
    "Murtuza Ahmed, Full-Stack Developer based in Karachi, Pakistan.",
    "Focus: e-commerce for small brands.",
    "GitHub: github.com/Murtuza-Ahmed.",
    "Open to freelance projects.",
    compact
      ? ""
      : "Currently building a clothing e-commerce store end to end, premium backend templates on GitHub, and this portfolio.",
    `Skills: ${skillNames.slice(0, 12).join(", ")}.`,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <figure className="overflow-hidden rounded-xl border border-forge-line bg-forge-coal shadow-[0_24px_64px_-24px_rgba(0,0,0,0.8)]">
      {/* Editor chrome — restrained: dots, filename, section label */}
      <figcaption className="flex items-center gap-3 border-b border-forge-line bg-white/[0.02] px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-forge-bronze-deep/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-forge-bronze/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-forge-amber/80" />
        </span>
        <span className="font-mono text-xs text-forge-body">murtuza.ts</span>
        <span
          aria-hidden="true"
          className="ml-auto font-mono text-[0.65rem] uppercase tracking-[0.2em] text-forge-mute"
        >
          About <span className="text-forge-amber">/&gt;</span>
        </span>
      </figcaption>

      <p className="sr-only">{plainText}</p>

      <div aria-hidden="true" className="overflow-x-auto">
        <pre className="min-w-max px-0 py-4 font-mono text-[0.8rem] leading-6 sm:text-[0.85rem]">
          {lines.map((line, i) => (
            <div key={i} className="flex">
              <span className="w-10 shrink-0 select-none pr-4 text-right text-forge-mute/50">
                {i + 1}
              </span>
              <code className="whitespace-pre pr-6">
                {line.length === 0
                  ? " "
                  : line.map((token, j) => (
                      <span key={j} className={token.className}>
                        {token.text}
                      </span>
                    ))}
                {i === lines.length - 1 && (
                  <span className="ml-2 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-forge-amber motion-reduce:animate-none" />
                )}
              </code>
            </div>
          ))}
        </pre>
      </div>
    </figure>
  );
}
