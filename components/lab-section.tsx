import { ArrowUpRight } from "lucide-react";
import { ForgeReveal, ForgeSectionHeader } from "@/components/forge";

/**
 * Lab — experiments and side builds that live outside the main Work
 * section. Hardcoded on purpose: these are not admin/DB projects, so
 * editing this list is a one-file change. Add new experiments here.
 */
const labItems = [
  {
    title: "Backend Template — MongoDB",
    description:
      "Production-ready Express 5 starter with JWT auth and refresh rotation, email OTP, dynamic RBAC and Cloudinary uploads.",
    tags: ["Express", "MongoDB", "JWT", "RBAC"],
    href: "https://github.com/Murtuza-Ahmed/backend-template-mongoDB",
  },
  {
    title: "Backend Template — PostgreSQL",
    description:
      "The same premium backend foundation on PostgreSQL with Prisma — auth, OTP, RBAC and uploads, ready to build on.",
    tags: ["Express", "PostgreSQL", "Prisma", "JWT"],
    href: "https://github.com/Murtuza-Ahmed/backend-template-postgreSQL",
  },
  {
    title: "E-commerce Storefront",
    description:
      "A clothing store I am building end to end — storefront live, auth and RBAC backend in progress, catalog next.",
    tags: ["React", "NestJS", "PostgreSQL"],
    href: "https://al-ucaaz.vercel.app",
  },
];

export function LabSection() {
  return (
    <section id="lab" className="scroll-mt-20">
      <div className="forge-section">
        <ForgeSectionHeader
          eyebrow="Lab"
          title="Experiments & side builds"
          lead="Templates, open-source starters and products in progress — the workshop behind the featured work."
        />

        <div className="mx-auto max-w-4xl">
          {labItems.map((item, index) => (
            <ForgeReveal key={item.title} delay={index * 100}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-3 border-t border-forge-line py-6 transition-colors last:border-b hover:border-forge-amber/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forge-amber sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-sm font-semibold text-forge-amber"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="font-display text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-forge-amber">
                    {item.title}
                  </span>
                  <span className="mt-1.5 block leading-7 text-muted-foreground">
                    {item.description}
                  </span>
                  <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.65rem] font-medium uppercase tracking-[0.2em] text-forge-mute">
                    {item.tags.map((tag) => (
                      <span key={tag}>
                        <span aria-hidden="true" className="text-forge-amber/70">
                          #
                        </span>
                        {tag}
                      </span>
                    ))}
                  </span>
                </span>

                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden h-5 w-5 shrink-0 text-forge-mute transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forge-amber motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0 sm:block"
                />
              </a>
            </ForgeReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
