"use client";

import { useEffect, useState } from "react";
import { ForgeReveal, ForgeEyebrow, ForgeSectionHeader } from "@/components/forge";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { AboutCode } from "@/components/about-code";
import { ProofStrip } from "@/components/proof-strip";
import type { About as AboutType, Skill } from "@/lib/types";
import { ContactCta } from "@/components/contact-cta";

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

/**
 * Quick Facts numbers are hidden for now — "1+ Happy Clients" and
 * friends undersell the work. Flip this to true when the numbers
 * are genuinely strong; until then the real-proof strip shows
 * in the same slot (components/proof-strip.tsx).
 */
const SHOW_QUICK_FACTS = false;

const quickFacts = [
  { value: "3+", label: "Projects" },
  { value: "1+", label: "Years Exp." },
  { value: "1+", label: "Happy Clients" },
  { value: "5+", label: "Technologies" },
];

/** Honest fallback bio (from the CV) — shown only if admin bio is empty. */
const FALLBACK_BIO = [
  "I'm Murtuza Ahmed, a full-stack developer from Karachi, Pakistan. I build online stores for small brands — storefront, backend, auth, and admin, end to end.",
  "I worked as a MERN Stack Developer at Suffah Tech (Sep 2023 – Feb 2025), building production web applications and an Institute Management System. Right now I'm building my own clothing e-commerce store with a NestJS backend: email OTP signup, JWT sessions, and role-based access control — deployed on AWS with Docker, Nginx and CI/CD.",
  "I've also published two open-source backend templates (MongoDB and PostgreSQL) that other developers can start from. Open to freelance projects — if you're a small brand that needs a store that actually works, let's talk.",
];

const FALLBACK_VALUES = [
  "Clean Code",
  "Security",
  "Performance",
  "Continuous Learning",
  "Honest Communication",
];

const FALLBACK_INTERESTS = [
  "E-commerce Development",
  "Backend Architecture",
  "Open Source",
  "Web Performance",
  "Clean Architecture",
  "Problem Solving",
];

const SKILL_GROUP_ORDER = [
  "Frontend",
  "Backend",
  "Database",
  "DevOps",
  "Tools",
  "Other",
];

/** CV skill groups — shown when the skills API has no entries yet. */
const CV_SKILL_GROUPS: { category: string; skills: string[] }[] = [
  {
    category: "Core",
    skills: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "NestJS",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "REST APIs",
    ],
  },
  {
    category: "Data & State",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "Prisma",
      "TypeORM",
      "Redux",
      "Zustand",
      "TanStack Query",
      "JWT Authentication",
      "OTP Auth",
      "RBAC",
    ],
  },
  {
    category: "DevOps & Cloud",
    skills: [
      "AWS EC2",
      "AWS S3",
      "CloudFront",
      "Docker",
      "Nginx",
      "GitHub Actions CI/CD",
      "Linux",
      "Vercel",
      "SSL (Certbot)",
    ],
  },
  {
    category: "Tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "npm",
      "Vite",
      "ESLint",
      "Vitest",
      "Sentry",
      "MongoDB Atlas",
      "Neon PostgreSQL",
      "Supabase",
    ],
  },
];

type SkillGroup = { category: string; skills: string[] };

/** Group DB skills by category in display order; extras keep their name. */
function groupSkills(skills: Skill[]): SkillGroup[] {
  const groups: SkillGroup[] = [];
  for (const cat of SKILL_GROUP_ORDER) {
    const names = skills.filter((s) => s.category === cat).map((s) => s.name);
    if (names.length > 0) groups.push({ category: cat, skills: names });
  }
  const extraCats = [
    ...new Set(
      skills
        .map((s) => s.category)
        .filter((c) => c && !SKILL_GROUP_ORDER.includes(c)),
    ),
  ];
  for (const cat of extraCats) {
    groups.push({
      category: cat,
      skills: skills.filter((s) => s.category === cat).map((s) => s.name),
    });
  }
  return groups;
}

/**
 * Mono grouped skill list — category label left, dot-separated names
 * right, hairline rows. No proficiency percentages: invented precision
 * helps nobody, and hover-only bars never worked on mobile.
 */
function SkillGroups({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="mx-auto max-w-4xl">
      {groups.map((group, index) => (
        <ForgeReveal key={group.category} delay={index * 80}>
          <div className="flex flex-col gap-2 border-t border-forge-line py-5 transition-colors last:border-b hover:border-forge-amber/50 sm:flex-row sm:gap-8">
            <p className="shrink-0 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-forge-amber sm:w-44 sm:pt-1">
              {group.category}
            </p>
            <p className="min-w-0 flex-1 font-mono text-sm leading-7 text-foreground/85">
              {group.skills.join(" · ")}
            </p>
          </div>
        </ForgeReveal>
      ))}
    </div>
  );
}

/** One mono list column (Values or Interests) — no icons, no filler. */
function MonoList({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <ForgeEyebrow>{label}</ForgeEyebrow>
      <ul className="mt-6">
        {items.map((item, index) => (
          <li
            key={item}
            className="flex items-baseline gap-4 border-t border-forge-line py-3.5 transition-colors last:border-b hover:border-forge-amber/50"
          >
            <span
              aria-hidden="true"
              className="font-mono text-xs font-semibold text-forge-amber"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-foreground">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function About() {
  const [about, setAbout] = useState<AboutType | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [aboutRes, skillsRes] = await Promise.all([
          fetch("/api/about"),
          fetch("/api/skills?limit=100"),
        ]);

        const aboutData = await aboutRes.json();
        const skillsData = await skillsRes.json();

        if (aboutData.data) setAbout(aboutData.data);
        if (Array.isArray(skillsData.data)) setSkills(skillsData.data);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const technicalSkills = skills.filter(
    (s) => (s.skillType || "technical") === "technical"
  );
  const engineeringSkills = skills.filter(
    (s) => s.skillType === "engineering"
  );

  const bioParagraphs = about?.bio
    ? about.bio.split(/\n+/).filter(Boolean)
    : FALLBACK_BIO;
  // Hero lead = first sentence of the real bio, so it can never
  // contradict what the admin panel says.
  const heroLead = bioParagraphs[0]?.split(/(?<=[.!?])\s+/)[0];

  const values = asArray<string>(about?.values);
  const interests = asArray<string>(about?.interests);

  const technicalGroups =
    technicalSkills.length > 0
      ? groupSkills(technicalSkills)
      : CV_SKILL_GROUPS;
  const engineeringGroups = groupSkills(engineeringSkills);

  return (
    <div className="relative">
      {/* Hero Section — left-aligned, small photo, bio-driven lead */}
      <section className="relative overflow-hidden">
        <div className="forge-hero-glow" />
        <div className="forge-section">
          <ForgeReveal>
            <div className="flex items-center gap-5">
              {about?.profileImage && (
                <div className="relative h-20 w-20 shrink-0 rounded-full border-2 border-forge-amber/40 shadow-[0_0_36px_-8px_rgba(255,178,56,0.5)]">
                  <Image
                    src={about.profileImage}
                    alt="Murtuza Ahmed"
                    width={80}
                    height={80}
                    className="rounded-full object-cover"
                  />
                </div>
              )}
              <ForgeEyebrow>About /&gt;</ForgeEyebrow>
            </div>
            <h1 className="forge-h1 mt-8 max-w-3xl">
              I build online stores for small brands.
            </h1>
            {heroLead && (
              <p className="forge-lead mt-6 max-w-2xl">{heroLead}</p>
            )}
          </ForgeReveal>
        </div>
      </section>

      {/* Bio + code block */}
      <section>
        <div className="forge-section">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <ForgeReveal>
              <ForgeEyebrow>My Journey</ForgeEyebrow>
              <div className="space-y-4 text-muted-foreground leading-relaxed mt-6">
                {bioParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </ForgeReveal>

            <ForgeReveal delay={0.15}>
              <ForgeEyebrow>About /&gt;</ForgeEyebrow>
              <div className="mt-6">
                <AboutCode
                  skills={technicalSkills.map((s) => s.name)}
                />
              </div>
            </ForgeReveal>
          </div>

          <ForgeReveal delay={0.1}>
            {SHOW_QUICK_FACTS ? (
              <div className="grid grid-cols-2 gap-4 mt-12 lg:grid-cols-4">
                {quickFacts.map((fact) => (
                  <div key={fact.label} className="forge-card p-6 text-center">
                    <div className="font-display text-3xl font-bold text-foreground">
                      {fact.value}
                    </div>
                    <div className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-forge-mute mt-2">
                      {fact.label}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <ProofStrip />
            )}
          </ForgeReveal>
        </div>
      </section>

      <hr className="forge-divider" />

      {/* Skills Section — mono grouped list, no proficiency bars */}
      <section>
        <div className="forge-section">
          <ForgeSectionHeader
            eyebrow="Skills />"
            title="What I work with."
            lead="The stack behind the store, the templates and the production apps — grouped the way I actually use it."
          />

          <SkillGroups groups={technicalGroups} />

          {engineeringGroups.length > 0 && (
            <div className="mt-14">
              <ForgeSectionHeader
                eyebrow="Engineering />"
                title="How I build."
                lead="The practices I rely on to design, build, and ship reliable software."
              />
              <SkillGroups groups={engineeringGroups} />
            </div>
          )}
        </div>
      </section>

      <hr className="forge-divider" />

      {/* Values + Interests — one mono two-column list */}
      <section>
        <div className="forge-section">
          <ForgeSectionHeader
            eyebrow="Values & Interests />"
            title="What drives the work."
          />

          <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-2">
            <ForgeReveal>
              <MonoList
                label="Values />"
                items={values.length > 0 ? values : FALLBACK_VALUES}
              />
            </ForgeReveal>
            <ForgeReveal delay={100}>
              <MonoList
                label="Interests />"
                items={interests.length > 0 ? interests : FALLBACK_INTERESTS}
              />
            </ForgeReveal>
          </div>
        </div>
      </section>

      <ContactCta secondaryHref="/projects" secondaryLabel="View my work" />
    </div>
  );
}
