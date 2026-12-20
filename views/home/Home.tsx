"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";
import type { Home as HomeType, Skill, Experience, Project } from "@/lib/types";
import {
  ForgeReveal,
  ForgeEyebrow,
  ForgeSectionHeader,
} from "@/components/forge";
import { WorkList } from "@/components/work-list";
import { LabSection } from "@/components/lab-section";
import { AboutCode } from "@/components/about-code";
import { HeroProof } from "@/components/proof-strip";
import { ContactCta } from "@/components/contact-cta";

// API projects carry `technologies` / `liveUrl` / `githubUrl`; the legacy
// `badges` / `live` / `github` fields are kept as fallbacks.
type ProjectCard = Project & { badges?: string[]; live?: string; github?: string };
// Fallback tech names shown when the skills API has no data yet.
const fallbackTechNames = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "NestJS",
  "MongoDB",
  "PostgreSQL",
  "Docker",
];

/** Render "Mon YYYY" from a date-ish value without ever showing "NaN". */
function safeMonthYear(value: unknown): string {
  if (!value) return "";
  const d = new Date(value as string);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

type ExperienceRow = {
  key: string;
  period: string;
  title: string;
  company: string;
  description?: string;
  tags: string[];
};

/**
 * CV fallback (resume-murtuza-ahmed.pdf, Dec 2026) shown when the
 * experience API has no entries yet, so visitors always see the real
 * work history instead of an admin-panel empty state.
 */
const CV_EXPERIENCE: ExperienceRow[] = [
  {
    key: "suffah-tech",
    period: "Sep 2023 – Feb 2025",
    title: "MERN Stack Developer",
    company: "Suffah Tech · Karachi, Pakistan",
    description:
      "Developed and maintained full-stack web applications with React, Next.js, Node.js and MongoDB — reusable components, REST APIs, authentication and authorization, and an Institute Management System (IMS).",
    tags: ["React", "Next.js", "Node.js", "MongoDB", "REST APIs"],
  },
  {
    key: "tekgravity",
    period: "May 2022 – Jul 2022",
    title: "WordPress Developer Intern",
    company: "TekGravity · Remote",
    description:
      "Three-month internship building and customizing WordPress websites — layouts, functionality, debugging and maintenance of existing sites.",
    tags: ["WordPress", "PHP", "Frontend"],
  },
];

/** Rotation order for the hero tech-stack groups. */
const TECH_GROUP_ORDER = [
  "Frontend",
  "Backend",
  "Database",
  "DevOps",
  "Tools",
  "Other",
];

/**
 * Rotating tech-stack: shows one skill group at a time (Frontend, Backend,
 * …, Engineering) and cycles every few seconds with a soft fade.
 * Static when there is a single group or the user prefers reduced motion.
 */
function RotatingTechStack({ skills }: { skills: Skill[] }) {
  const groups = useMemo(() => {
    if (skills.length === 0) {
      return [{ label: "Core Stack", items: fallbackTechNames }];
    }
    const built: { label: string; items: string[] }[] = [];
    for (const cat of TECH_GROUP_ORDER) {
      const names = skills
        .filter(
          (s) => (s.skillType || "technical") === "technical" && s.category === cat,
        )
        .map((s) => s.name);
      if (names.length > 0) built.push({ label: cat, items: names.slice(0, 8) });
    }
    const engNames = skills
      .filter((s) => s.skillType === "engineering")
      .map((s) => s.name);
    if (engNames.length > 0)
      built.push({ label: "Engineering", items: engNames.slice(0, 8) });
    return built.length > 0
      ? built
      : [{ label: "Core Stack", items: fallbackTechNames }];
  }, [skills]);

  const [index, setIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  // Reset the rotation when the number of groups changes (e.g. skills load).
  const [prevGroupCount, setPrevGroupCount] = useState(groups.length);
  if (prevGroupCount !== groups.length) {
    setPrevGroupCount(groups.length);
    setIndex(0);
  }

  useEffect(() => {
    if (groups.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const id = window.setInterval(() => {
      setFading(true);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => {
        setIndex((i) => (i + 1) % groups.length);
        setFading(false);
      }, 280);
    }, 3600);
    return () => {
      window.clearInterval(id);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [groups.length]);

  const goTo = (i: number) => {
    if (i === index || fading) return;
    setFading(true);
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => {
      setIndex(i);
      setFading(false);
    }, 220);
  };

  const group = groups[index % groups.length];

  return (
    <div className="mt-12">
      <ForgeEyebrow>Tech Stack</ForgeEyebrow>
      <div className="mt-6 flex min-h-[148px] flex-col items-start">
        <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-forge-amber">
          {group.label}
        </p>
        <div
          className={`mt-4 flex flex-wrap justify-start gap-3 transition-all duration-300 ${
            fading ? "translate-y-2 opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          {group.items.map((name) => (
            <span key={name} className="forge-chip">
              {name}
            </span>
          ))}
        </div>
        {groups.length > 1 && (
          <div className="mt-5 flex items-center gap-2">
            {groups.map((g, i) => (
              <button
                key={g.label}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${g.label} skills`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-6 bg-forge-amber"
                    : "w-1.5 bg-black/20 hover:bg-black/40 dark:bg-white/20 dark:hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const [home, setHome] = useState<HomeType | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [projects, setProjects] = useState<ProjectCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [homeRes, skillsRes, experienceRes, projectsRes] =
          await Promise.all([
            fetch("/api/home"),
            fetch("/api/skills?limit=100"),
            fetch("/api/experience?limit=100"),
            fetch("/api/projects?limit=3"),
          ]);

        const homeData = await homeRes.json();
        const skillsData = await skillsRes.json();
        const experienceData = await experienceRes.json();
        const projectsData = await projectsRes.json();

        if (homeData.data) setHome(homeData.data);
        if (Array.isArray(skillsData.data))
          setSkills(skillsData.data.slice(0, 48));
        if (Array.isArray(experienceData.data))
          setExperience(experienceData.data);
        if (Array.isArray(projectsData.data))
          setProjects(projectsData.data);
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
        <Loader2 className="h-8 w-8 animate-spin text-forge-amber" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden">
        <div className="forge-hero-glow" />
        <div className="forge-section">
          <ForgeReveal>
            <span className="forge-pill-badge">
              <span className="forge-pulse-dot" />
              Available for new opportunities
            </span>
          </ForgeReveal>

          <ForgeReveal delay={100}>
            <p className="mt-10 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-forge-mute">
              Hi, I&apos;m
            </p>
            <h1 className="forge-hero-name mt-3" aria-label="Murtuza Ahmed">
              <span className="block" aria-hidden="true">
                Murtuza
              </span>
              <span className="forge-hero-name-outline block" aria-hidden="true">
                Ahmed
                <span className="text-forge-amber [-webkit-text-stroke:0px]">
                  .
                </span>
              </span>
            </h1>
            <div className="mt-6 font-display text-2xl font-semibold text-forge-amber md:text-4xl">
              <TypeAnimation
                sequence={[
                  "E-commerce Developer",
                  1000,
                  "Full-Stack Developer",
                  1000,
                  "NestJS + Next.js",
                  1000,
                  "Store Builder for Small Brands",
                  1000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="font-display text-2xl font-semibold text-forge-amber md:text-4xl"
              />
            </div>
            <p className="forge-lead mt-6 max-w-2xl">
              I build online stores for small brands — storefront, backend,
              auth and admin, end to end. Right now I&apos;m building my own
              clothing e-commerce store with a NestJS backend, and I ship on
              AWS with Docker and CI/CD.
            </p>
          </ForgeReveal>

          {/* Tech Stack — rotating groups, live from the skills API */}
          <ForgeReveal delay={200}>
            <RotatingTechStack skills={skills} />
          </ForgeReveal>

          <ForgeReveal delay={200}>
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link
                href={home?.ctaButtonLink || "/contact"}
                className="forge-btn-primary group"
              >
                {home?.ctaButtonText || "Hire Me"}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/projects" className="forge-btn-ghost">
                View Work
              </Link>
            </div>
          </ForgeReveal>

          {/* Real proof instead of small numbers — see proof-strip.tsx */}
          <ForgeReveal delay={200}>
            <HeroProof />
          </ForgeReveal>
        </div>
      </section>

      {/* About Teaser */}
      <section id="about">
        <div className="forge-section">
          <ForgeSectionHeader
            eyebrow="About />"
            title="A developer who ships the whole store."
            lead="Full-stack developer from Karachi — MERN Stack Developer at Suffah Tech (2023–2025), now building my own clothing store end to end: OTP signup, JWT sessions, role-based access, admin and all."
          />
          <ForgeReveal>
            <div className="mx-auto max-w-3xl">
              <AboutCode
                compact
                skills={skills
                  .filter((s) => (s.skillType || "technical") === "technical")
                  .map((s) => s.name)}
              />
            </div>
          </ForgeReveal>
          <ForgeReveal delay={100}>
            <div className="mt-8 text-center">
              <Link href="/about" className="forge-btn-ghost group">
                More About Me
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </ForgeReveal>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects">
        <div className="forge-section">
          <ForgeSectionHeader eyebrow="Projects" title="Featured work" />
          {projects.length === 0 ? (
            <p className="text-center font-mono text-sm text-forge-mute">
              Selected work is being updated — see the Lab below meanwhile.
            </p>
          ) : (
            <ForgeReveal>
              <WorkList
                projects={projects.map((project) => ({
                  _id: project._id,
                  title: project.title,
                  description: project.description,
                  image: project.image,
                  technologies:
                    project.technologies && project.technologies.length > 0
                      ? project.technologies
                      : (project.badges ?? []),
                  liveUrl: project.liveUrl || project.live,
                  githubUrl: project.githubUrl || project.github,
                  featured: project.featured,
                }))}
              />
            </ForgeReveal>
          )}
          {projects.length > 0 && (
            <ForgeReveal delay={150}>
              <div className="mt-10 text-center">
                <Link href="/projects" className="forge-btn-ghost group">
                  View All Projects
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </ForgeReveal>
          )}
        </div>
      </section>

      {/* Lab Section — experiments & side builds */}
      <LabSection />

      {/* Experience Section — mono rows like the Lab, real history only */}
      <section id="experience">
        <div className="forge-section">
          <ForgeSectionHeader
            eyebrow="Experience />"
            title="Where I've shipped real work."
            lead="Production applications, business systems and client sites — the work behind the store I am building now."
          />
          <div className="mx-auto max-w-4xl">
            {(experience.length > 0
              ? experience.map<ExperienceRow>((item) => {
                  const start = safeMonthYear(item.startDate);
                  const end = item.endDate
                    ? safeMonthYear(item.endDate)
                    : "Present";
                  return {
                    key: item._id,
                    period: start ? `${start} – ${end}` : end,
                    title: item.jobTitle || "Role",
                    company: item.company || "",
                    description: item.description,
                    tags: item.technologies ?? [],
                  };
                })
              : CV_EXPERIENCE
            ).map((row, index) => (
              <ForgeReveal key={row.key} delay={index * 100}>
                <article className="flex flex-col gap-3 border-t border-forge-line py-6 transition-colors last:border-b hover:border-forge-amber/50 sm:flex-row sm:gap-8">
                  <p className="shrink-0 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-forge-amber sm:w-44 sm:pt-1.5">
                    {row.period}
                  </p>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                      {row.title}
                    </h3>
                    {row.company && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {row.company}
                      </p>
                    )}
                    {row.description && (
                      <p className="mt-2 leading-7 text-muted-foreground">
                        {row.description}
                      </p>
                    )}
                    {row.tags.length > 0 && (
                      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.65rem] font-medium uppercase tracking-[0.2em] text-forge-mute">
                        {row.tags.map((tag) => (
                          <span key={tag}>
                            <span
                              aria-hidden="true"
                              className="text-forge-amber/70"
                            >
                              #
                            </span>
                            {tag}
                          </span>
                        ))}
                      </p>
                    )}
                  </div>
                </article>
              </ForgeReveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />

      <a
        href="#top"
        className="fixed bottom-6 right-6 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full border border-forge-line bg-forge-coal/90 text-forge-amber shadow-[0_0_24px_-6px_rgba(255,178,56,0.4)] backdrop-blur transition-transform hover:-translate-y-1"
        aria-label="Back to top"
      >
        <ArrowRight className="rotate-90 h-5 w-5" />
      </a>
    </div>
  );
}
