"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FolderOpen, Star } from "lucide-react";

/**
 * Numbered work list — Yasio-inspired rows in the Midnight Forge identity.
 * Desktop: `01 → Big Title` rows, project image floats in on hover/focus.
 * Mobile: image sits inline above the title, everything tappable.
 * Data comes from the existing projects API; no shape changes.
 */
export interface WorkListProject {
  _id: string;
  title: string;
  description?: string;
  image?: string;
  technologies?: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

function WorkRow({
  project,
  index,
}: {
  project: WorkListProject;
  index: number;
}) {
  const num = String(index + 1).padStart(2, "0");
  const technologies = Array.isArray(project.technologies)
    ? project.technologies
    : [];
  const primaryUrl = project.liveUrl || project.githubUrl;
  const title = project.title || "Untitled project";

  const titleBlock = (
    <>
      <span className="flex items-baseline gap-4 sm:gap-6">
        <span
          aria-hidden="true"
          className="font-mono text-sm font-semibold tracking-[0.25em] text-forge-amber"
        >
          {num}
        </span>
        <span className="font-display text-3xl font-bold leading-tight tracking-tight text-white transition-all duration-300 group-hover:translate-x-2 group-hover:text-forge-amber group-focus-within:translate-x-2 group-focus-within:text-forge-amber sm:text-4xl lg:text-5xl">
          {title}
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="h-7 w-7 shrink-0 self-center text-forge-amber opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 group-focus-within:translate-x-1 group-focus-within:opacity-100 lg:h-9 lg:w-9"
        />
      </span>
      {(technologies.length > 0 || project.featured) && (
        <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 pl-10 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-forge-mute sm:pl-14">
          {project.featured && (
            <span className="inline-flex items-center gap-1 text-forge-amber">
              <Star aria-hidden="true" className="h-3 w-3" />
              Featured
            </span>
          )}
          {technologies.slice(0, 4).join(" · ")}
        </span>
      )}
    </>
  );

  return (
    <li className="group relative border-b border-forge-line first:border-t">
      {/* Mobile / tablet: inline image */}
      <div className="pt-6 lg:hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt={title}
            width={800}
            height={450}
            className="aspect-[16/9] w-full rounded-xl border border-forge-line object-cover"
          />
        ) : (
          <div className="flex aspect-[16/9] w-full items-center justify-center rounded-xl border border-forge-line bg-forge-brown-1">
            <FolderOpen aria-hidden="true" className="h-10 w-10 text-forge-mute" />
          </div>
        )}
      </div>

      <div className="relative py-6 lg:py-9">
        {primaryUrl ? (
          <Link
            href={primaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forge-amber"
            aria-label={`${title} — open project`}
          >
            {titleBlock}
          </Link>
        ) : (
          <div>{titleBlock}</div>
        )}

        {project.description && (
          <p className="mt-3 line-clamp-2 max-w-2xl pl-10 text-sm leading-7 text-muted-foreground sm:pl-14 lg:line-clamp-1">
            {project.description}
          </p>
        )}

        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-4 flex flex-wrap gap-5 pl-10 sm:pl-14">
            {project.liveUrl && (
              <Link
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-forge-mute transition-colors hover:text-forge-amber focus-visible:text-forge-amber"
              >
                Live Demo →
              </Link>
            )}
            {project.githubUrl && (
              <Link
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-forge-mute transition-colors hover:text-forge-amber focus-visible:text-forge-amber"
              >
                GitHub →
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Desktop: floating hover preview */}
      {project.image && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-16 top-1/2 z-10 hidden w-80 -translate-y-1/2 rotate-2 scale-95 overflow-hidden rounded-xl border border-[rgba(255,178,56,0.35)] opacity-0 shadow-[0_24px_70px_-24px_rgba(255,178,56,0.45)] transition-all duration-300 ease-out group-hover:rotate-0 group-hover:scale-100 group-hover:opacity-100 group-focus-within:rotate-0 group-focus-within:scale-100 group-focus-within:opacity-100 lg:block"
        >
          <Image
            src={project.image}
            alt=""
            width={640}
            height={480}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      )}
    </li>
  );
}

export function WorkList({ projects }: { projects: WorkListProject[] }) {
  return (
    <ol className="list-none">
      {projects.map((project, index) => (
        <WorkRow key={project._id} project={project} index={index} />
      ))}
    </ol>
  );
}
