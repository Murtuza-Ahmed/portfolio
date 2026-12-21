"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import type {
  Experience,
  Education,
  Certification,
  Skill,
  Resume as ResumeData,
} from "@/lib/types";
import { ForgeReveal } from "@/components/forge";
import { ContactCta } from "@/components/contact-cta";

/**
 * Resume page — Yasio label language with restraint: mono `Resume />`
 * labels, hairline dividers, mono period dates, no cards. A resume must
 * stay scannable and printable, so no tiles or code-class here.
 *
 * Data: admin/DB records win where they exist (resume record, experience,
 * education, skills, certifications). When a section is empty in the DB,
 * the fallback below — taken from the owner's updated CV
 * (resume-murtuza-ahmed.pdf, Dec 2026) — is shown instead, so the page is
 * never empty or out of date. Projects and languages have no admin source
 * yet and come from the CV directly.
 *
 * Phone is deliberately not displayed (same call as the Contact page);
 * it lives on the downloadable PDF only.
 */

const CV = {
  fullName: "Murtuza Ahmed",
  title: "Full-Stack JavaScript Developer",
  email: "murtuza.programmer@gmail.com",
  location: "Karachi, Pakistan",
  website: "www.murtuza-ahmed.app",
  websiteHref: "https://www.murtuza-ahmed.app",
  linkedin: "linkedin.com/in/murtuza-ahmed-36012628b",
  linkedinHref: "https://www.linkedin.com/in/murtuza-ahmed-36012628b",
  github: "github.com/Murtuza-Ahmed",
  githubHref: "https://github.com/Murtuza-Ahmed",
  summary:
    "Full-Stack JavaScript Developer building and shipping production web applications with React, Next.js, Node.js, NestJS, Express.js, MongoDB, PostgreSQL, and TypeScript. Experienced in responsive frontend interfaces, REST APIs, authentication and authorization (JWT, OTP, RBAC), admin dashboards, and database-driven applications. Focused on complete delivery — from application code to Docker containers, AWS EC2/S3/CloudFront hosting, Nginx with SSL, and CI/CD pipelines with GitHub Actions.",
  downloadUrl: "/resume-murtuza-ahmed.pdf",
};

type TimelineEntry = {
  key: string;
  title: string;
  org: string;
  period: string;
  description?: string;
  bullets?: string[];
  tags?: string[];
};

const CV_EXPERIENCE: TimelineEntry[] = [
  {
    key: "suffah-tech",
    title: "MERN Stack Developer",
    org: "Suffah Tech · Karachi, Pakistan",
    period: "Sep 2023 – Feb 2025",
    bullets: [
      "Developed and maintained full-stack web applications using JavaScript, React, Next.js, Node.js, and MongoDB.",
      "Built reusable frontend components and responsive user interfaces with a focus on usability and maintainability.",
      "Developed and integrated REST APIs for frontend and backend communication.",
      "Worked with authentication, authorization, database operations, and application-level business logic.",
      "Contributed to the development of an Institute Management System (IMS) and other business-oriented applications.",
      "Debugged application issues, optimized existing functionality, and implemented new features based on project requirements.",
      "Collaborated with team members throughout development, testing, debugging, and deployment workflows.",
    ],
  },
  {
    key: "tekgravity",
    title: "WordPress Developer Intern",
    org: "TekGravity · Remote",
    period: "May 2022 – Jul 2022",
    bullets: [
      "Completed a 3-month internship focused on WordPress development.",
      "Worked with WordPress, PHP, website customization, and frontend technologies.",
      "Assisted in developing and modifying website layouts and functionality according to project requirements.",
      "Gained practical experience in web development, debugging, and maintaining existing websites.",
    ],
  },
];

const CV_EDUCATION: TimelineEntry[] = [
  {
    key: "suffah-institute",
    title: "React Developer / Computer Science",
    org: "Suffah Institute of Technology · Karachi",
    period: "2024",
  },
  {
    key: "saylani",
    title: "Full Stack Development / Computer Science",
    org: "Saylani Mass IT Training · Karachi",
    period: "2023 – 2024",
  },
  {
    key: "cit",
    title: "CIT — Computer Information Technology",
    org: "I.T.B.W · Karachi",
    period: "2021",
  },
];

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
      "AWS (EC2, S3, CloudFront)",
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

const CV_PROJECTS: {
  name: string;
  status: string;
  description: string;
  tech: string;
  links: { label: string; href: string }[];
}[] = [
  {
    name: "Al-ucaaz — E-Commerce Platform",
    status: "Live",
    description:
      "Full-stack e-commerce platform for a night-suits clothing business, live in production. React + TypeScript storefront on AWS S3/CloudFront; NestJS API with OTP authentication and dynamic RBAC on Neon PostgreSQL, running in Docker on AWS EC2 behind Nginx with SSL. Sentry error monitoring, product catalog, cart, wishlist, and admin area.",
    tech: "React · TypeScript · Vite · NestJS · PostgreSQL (Neon) · Docker · AWS EC2/S3/CloudFront · Nginx · GitHub Actions",
    links: [
      {
        label: "Frontend",
        href: "https://github.com/Murtuza-Ahmed/e-commerce-frontend",
      },
      {
        label: "Backend",
        href: "https://github.com/Murtuza-Ahmed/e-commerce-backend-nestjs",
      },
    ],
  },
  {
    name: "Personal Portfolio & Admin Dashboard",
    status: "Live",
    description:
      "Full-stack portfolio on Next.js and TypeScript with MongoDB, live on a custom domain. Admin dashboard for managing content, JWT authentication with secure cookie-based sessions, database-driven projects/skills/settings, contact form via Resend, SEO, and Sentry monitoring on Vercel.",
    tech: "Next.js · TypeScript · React · MongoDB · JWT · Tailwind CSS · Sentry · Vercel",
    links: [
      { label: "Live", href: "https://www.murtuza-ahmed.app" },
      { label: "Repo", href: "https://github.com/Murtuza-Ahmed/portfolio" },
    ],
  },
  {
    name: "Todo App — NestJS Backend on AWS",
    status: "Live",
    description:
      "Task-manager application with a NestJS + TypeORM backend and Neon PostgreSQL, hosted on AWS EC2 with PM2, Nginx reverse proxy, and SSL via Certbot. React frontend on Vercel connected to the EC2 API.",
    tech: "NestJS · TypeORM · PostgreSQL (Neon) · AWS EC2 · Nginx · PM2 · Vercel",
    links: [
      {
        label: "Live",
        href: "https://todo-app-nestjs-frontend.vercel.app",
      },
      { label: "Repo", href: "https://github.com/Murtuza-Ahmed/todo-app-nestjs" },
    ],
  },
  {
    name: "Production-Ready Node.js Backend Template",
    status: "Open source",
    description:
      "Reusable Node.js and Express.js backend starter for production-oriented REST API development — structured architecture, PostgreSQL with Prisma, centralized error handling, JWT authentication with role-based access control, health/readiness endpoints, automated testing and linting.",
    tech: "Node.js · Express.js · PostgreSQL · Prisma · REST APIs · JWT · RBAC · ESLint",
    links: [
      {
        label: "Repo",
        href: "https://github.com/Murtuza-Ahmed/mern-authentication-backend",
      },
    ],
  },
  {
    name: "HK Perfume — E-Commerce Platform",
    status: "In development",
    description:
      "E-commerce platform for watches, Islamic topis, attar/itr perfumes, and lifestyle accessories. React, TypeScript, Vite, and TanStack Start storefront with Supabase for authentication and database; dedicated NestJS + PostgreSQL backend planned.",
    tech: "React · Vite · TanStack Start · TypeScript · Supabase",
    links: [
      { label: "Repo", href: "https://github.com/Murtuza-Ahmed/HK-perfume" },
    ],
  },
];

const CV_LANGUAGES = "English (Basic) · Urdu (Native)";

/** "Sep 2023" from a date-ish value; never "NaN" or "Invalid Date". */
function safeMonthYear(value: unknown): string {
  if (!value) return "";
  const d = new Date(value as string);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function safeYear(value: unknown): string {
  if (!value) return "";
  const d = new Date(value as string);
  return Number.isNaN(d.getTime()) ? "" : String(d.getFullYear());
}

function periodOf(start: unknown, end: unknown): string {
  const from = safeMonthYear(start);
  const to = end ? safeMonthYear(end) : "Present";
  if (!from) return to === "Present" ? "" : to;
  return `${from} – ${to}`;
}

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

/** Non-empty trimmed string from the DB record, else the CV fallback. */
function pick(value: string | undefined, fallback: string): string {
  return value && value.trim() ? value.trim() : fallback;
}

/** Ensure an href for a possibly scheme-less admin value. */
function hrefOf(value: string): string {
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="font-mono text-sm font-semibold text-forge-mute">
      {children}{" "}
      <span aria-hidden="true" className="text-forge-amber">
        {"/>"}
      </span>
    </p>
  );
}

function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="mt-8">
      {entries.map((entry, index) => (
        <article
          key={entry.key}
          className={`relative border-l border-forge-line pb-10 pl-6 sm:pl-8 ${
            index === entries.length - 1 ? "pb-2" : ""
          }`}
        >
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-forge-amber shadow-[0_0_12px_2px_rgba(255,178,56,0.55)]"
          />
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="font-display text-xl font-bold text-foreground">
              {entry.title}
            </h3>
            {entry.period && (
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-forge-amber">
                {entry.period}
              </p>
            )}
          </div>
          <p className="mt-1 font-medium text-forge-body">{entry.org}</p>

          {entry.description && (
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {entry.description}
            </p>
          )}

          {entry.bullets && entry.bullets.length > 0 && (
            <ul className="mt-3 space-y-2 text-muted-foreground">
              {entry.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start">
                  <span
                    aria-hidden="true"
                    className="mr-3 mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forge-amber/80"
                  />
                  <span className="leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          )}

          {entry.tags && entry.tags.length > 0 && (
            <p className="mt-4 font-mono text-xs leading-relaxed text-forge-mute">
              {entry.tags.map((tag) => `#${tag.replace(/\s+/g, "")}`).join("  ")}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}

export default function Resume() {
  const [experience, setExperience] = useState<Experience[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [expRes, eduRes, certRes, skillsRes, resumeRes] =
          await Promise.all([
            fetch("/api/experience?limit=100"),
            fetch("/api/education?limit=100"),
            fetch("/api/certifications?limit=100"),
            fetch("/api/skills?limit=100"),
            fetch("/api/resume"),
          ]);

        const expData = await expRes.json();
        const eduData = await eduRes.json();
        const certData = await certRes.json();
        const skillsData = await skillsRes.json();
        const resumeData = await resumeRes.json();

        if (Array.isArray(expData.data)) setExperience(expData.data);
        if (Array.isArray(eduData.data)) setEducation(eduData.data);
        if (Array.isArray(certData.data)) setCertifications(certData.data);
        if (Array.isArray(skillsData.data)) setSkills(skillsData.data);
        if (resumeData.data) setResume(resumeData.data);
      } catch (error) {
        console.error("Failed to fetch resume data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="font-mono text-sm text-forge-mute">
          loading resume
          <span aria-hidden="true" className="text-forge-amber">
            …
          </span>
        </p>
      </div>
    );
  }

  const fullName = pick(resume?.fullName, CV.fullName);
  const title = pick(resume?.title, CV.title);
  const summary = pick(resume?.summary, CV.summary);
  const email = pick(resume?.email, CV.email);
  // City only — a longer admin value is a street address and stays private.
  const location =
    resume?.location && resume.location.trim().length <= 25
      ? resume.location.trim()
      : CV.location;
  const website = pick(resume?.website, CV.website).replace(/\/$/, "");
  const linkedin = pick(resume?.linkedin, CV.linkedin).replace(/\/$/, "");
  const github = pick(resume?.github, CV.github).replace(/\/$/, "");
  // Bundled PDF is the source of truth. An admin downloadUrl is honoured
  // only when it is a same-origin relative path; absolute external URLs are
  // ignored — the previous Cloudinary PDF URL returned HTTP 401 (Cloudinary
  // blocks PDF delivery for this account), so visitors must never be sent
  // there. To update the CV, replace public/resume-murtuza-ahmed.pdf.
  const adminDownloadUrl = resume?.downloadUrl?.trim() ?? "";
  const downloadUrl =
    adminDownloadUrl.startsWith("/") && !adminDownloadUrl.startsWith("//")
      ? adminDownloadUrl
      : CV.downloadUrl;

  const experienceEntries: TimelineEntry[] =
    experience.length > 0
      ? experience.map((job) => ({
          key: job._id,
          title: job.jobTitle,
          org: job.company,
          period: periodOf(job.startDate, job.endDate),
          description: job.description || undefined,
          tags: asArray<string>(job.technologies),
        }))
      : CV_EXPERIENCE;

  const educationEntries: TimelineEntry[] =
    education.length > 0
      ? education.map((edu) => ({
          key: edu._id,
          title: edu.field ? `${edu.degree} / ${edu.field}` : edu.degree,
          org: edu.school,
          period: periodOf(edu.startDate, edu.endDate),
          bullets: asArray<string>(edu.achievements),
        }))
      : CV_EDUCATION;

  const skillGroups =
    skills.length > 0
      ? Object.entries(
          skills.reduce(
            (acc, skill) => {
              const key = skill.category || "Other";
              if (!acc[key]) acc[key] = [];
              acc[key].push(skill.name);
              return acc;
            },
            {} as Record<string, string[]>,
          ),
        ).map(([category, names]) => ({ category, skills: names }))
      : CV_SKILL_GROUPS;

  const contactLinks = [
    { label: "Email", value: email, href: `mailto:${email}` },
    { label: "Location", value: location },
    { label: "Portfolio", value: website, href: hrefOf(website) },
    { label: "GitHub", value: github, href: hrefOf(github) },
    { label: "LinkedIn", value: linkedin, href: hrefOf(linkedin) },
  ];

  return (
    <div className="resume-print relative">
      {/* Header */}
      <section className="relative overflow-hidden">
        <div className="forge-hero-glow resume-no-print" aria-hidden="true" />
        <div className="mx-auto w-full max-w-4xl px-4 pb-14 pt-20 md:px-6 md:pt-28">
          <ForgeReveal>
            <SectionLabel>Resume</SectionLabel>
            <h1 className="forge-h1 mt-6">{fullName}</h1>
            <p className="mt-4 font-mono text-sm font-semibold uppercase tracking-[0.18em] text-forge-amber">
              {title}
            </p>

            <dl className="mt-10 border-t border-forge-line">
              {contactLinks.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-[7rem_1fr] items-baseline gap-4 border-b border-forge-line py-3 sm:grid-cols-[9rem_1fr]"
                >
                  <dt className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-forge-mute">
                    {item.label}
                  </dt>
                  <dd className="min-w-0 break-words text-forge-body">
                    {item.href ? (
                      <a
                        href={item.href}
                        {...(item.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="underline decoration-forge-amber/40 underline-offset-4 transition-colors hover:text-forge-amber hover:decoration-forge-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forge-amber"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="resume-no-print mt-10">
              {/* Opens in a new tab so the resume page stays put; no
                  `download` attribute — with target="_blank" it can leave
                  an empty tab behind, and the PDF viewer offers saving. */}
              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="forge-btn-primary group"
              >
                <Download
                  aria-hidden="true"
                  className="mr-2 h-5 w-5 transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                />
                Download CV (PDF)
              </a>
            </div>
          </ForgeReveal>
        </div>
      </section>

      {/* Content */}
      <div className="mx-auto w-full max-w-4xl px-4 pb-20 md:px-6 md:pb-28">
        {/* Summary */}
        <ForgeReveal>
          <section className="border-t border-forge-line py-12">
            <SectionLabel>Summary</SectionLabel>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-forge-body">
              {summary}
            </p>
          </section>
        </ForgeReveal>

        {/* Experience */}
        <ForgeReveal delay={80}>
          <section className="border-t border-forge-line py-12">
            <SectionLabel>Experience</SectionLabel>
            <Timeline entries={experienceEntries} />
          </section>
        </ForgeReveal>

        {/* Projects (from CV — no admin source yet) */}
        <ForgeReveal delay={120}>
          <section className="border-t border-forge-line py-12">
            <SectionLabel>Projects</SectionLabel>
            <div className="mt-8 space-y-10">
              {CV_PROJECTS.map((project) => (
                <article key={project.name}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="font-display text-xl font-bold text-foreground">
                      {project.name}
                    </h3>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-forge-amber">
                      {project.status}
                    </p>
                  </div>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <p className="mt-3 font-mono text-xs leading-relaxed text-forge-mute">
                    {project.tech}
                  </p>
                  <p className="resume-no-print mt-3 flex flex-wrap gap-x-5 gap-y-1">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 font-mono text-xs font-semibold text-forge-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forge-amber"
                      >
                        {link.label}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                        />
                      </a>
                    ))}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </ForgeReveal>

        {/* Skills */}
        <ForgeReveal delay={160}>
          <section className="border-t border-forge-line py-12">
            <SectionLabel>Skills</SectionLabel>
            <dl className="mt-8 space-y-6">
              {skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-6"
                >
                  <dt className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-forge-amber">
                    {group.category}
                  </dt>
                  <dd className="leading-relaxed text-forge-body">
                    {group.skills.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </ForgeReveal>

        {/* Education */}
        <ForgeReveal delay={200}>
          <section className="border-t border-forge-line py-12">
            <SectionLabel>Education</SectionLabel>
            <Timeline entries={educationEntries} />
          </section>
        </ForgeReveal>

        {/* Certifications (DB only — none on the CV) */}
        {certifications.length > 0 && (
          <ForgeReveal delay={240}>
            <section className="border-t border-forge-line py-12">
              <SectionLabel>Certifications</SectionLabel>
              <div className="mt-8 space-y-6">
                {certifications.map((cert) => (
                  <article
                    key={cert._id}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"
                  >
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">
                        {cert.name}
                      </h3>
                      <p className="mt-0.5 text-muted-foreground">
                        {cert.issuer}
                        {safeYear(cert.date) ? ` · ${safeYear(cert.date)}` : ""}
                      </p>
                    </div>
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="resume-no-print group inline-flex items-center gap-1 font-mono text-xs font-semibold text-forge-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forge-amber"
                      >
                        View credential
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                        />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </section>
          </ForgeReveal>
        )}

        {/* Languages (from CV) */}
        <ForgeReveal delay={280}>
          <section className="border-t border-forge-line py-12">
            <SectionLabel>Languages</SectionLabel>
            <p className="mt-6 text-forge-body">{CV_LANGUAGES}</p>
          </section>
        </ForgeReveal>
      </div>

      <div className="resume-no-print">
        <ContactCta secondaryHref="/projects" secondaryLabel="View my work" />
      </div>
    </div>
  );
}
