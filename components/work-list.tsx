"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FolderOpen, Star } from "lucide-react";

/**
 * Work tiles — Yasio-style staggered cascade in the Midnight Forge identity.
 * No rows: large image tiles step diagonally left → center → right, title
 * overlapping the image's left edge, thick rule + mono number + arrow below
 * it. Hover (desktop): other tiles dim, hovered tile tilts in 3D following
 * the cursor. Mobile: tiles stack full-width, title still overlapping.
 * Data comes from the existing projects API; no shape changes. Description
 * and technologies are deliberately not shown on tiles (Yasio-clean); the
 * GitHub link stays as a small mono link under the arrow.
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

/** Diagonal cascade positions on desktop: left, center, right, repeat. */
const CASCADE = ["lg:ml-0", "lg:ml-[29%]", "lg:ml-[58%]"] as const;

function WorkTile({
  project,
  index,
  dimmed,
  onActiveChange,
}: {
  project: WorkListProject;
  index: number;
  dimmed: boolean;
  onActiveChange: (active: boolean) => void;
}) {
  const [tilt, setTilt] = useState<string>("");
  const num = String(index + 1).padStart(2, "0");
  const primaryUrl = project.liveUrl || project.githubUrl;
  const title = project.title || "Untitled project";
  const showGithubLink = Boolean(project.liveUrl && project.githubUrl);

  function handlePointerMove(event: React.PointerEvent<HTMLLIElement>) {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt(
      `rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`,
    );
  }

  const image = project.image ? (
    <Image
      src={project.image}
      alt={title}
      width={960}
      height={540}
      className="aspect-[16/9] w-full object-cover"
    />
  ) : (
    <div className="flex aspect-[16/9] w-full items-center justify-center bg-gradient-to-br from-forge-brown-2 via-forge-brown-1 to-forge-coal">
      <FolderOpen aria-hidden="true" className="h-12 w-12 text-forge-mute" />
    </div>
  );

  const imageBlock = (
    <div className="relative ml-[14%] w-[86%] overflow-hidden shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] lg:ml-[16%] lg:w-[84%]">
      {image}
      {/* Dark gradient fading in from the left edge, under the title */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent"
      />
    </div>
  );

  const titleText = (
    <span className="block font-display text-[1.65rem] font-bold leading-[1.08] tracking-tight text-white sm:text-3xl lg:text-[2rem]">
      {title}
    </span>
  );

  return (
    <li
      className={`relative w-full transition-opacity duration-500 motion-reduce:transition-none lg:w-[42%] ${CASCADE[index % 3]} ${
        index === 0 ? "" : "mt-16 lg:mt-14"
      } ${dimmed ? "opacity-35" : "opacity-100"}`}
      style={{ perspective: "1100px" }}
      onMouseEnter={() => onActiveChange(true)}
      onMouseLeave={() => {
        onActiveChange(false);
        setTilt("");
      }}
      onFocus={() => onActiveChange(true)}
      onBlur={() => onActiveChange(false)}
      onPointerMove={handlePointerMove}
    >
      <div
        className="relative transition-transform duration-300 ease-out will-change-transform motion-reduce:transition-none"
        style={{
          transform: tilt || undefined,
          transformStyle: "preserve-3d",
        }}
      >
        {primaryUrl ? (
          <Link
            href={primaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} — open project`}
            className="block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forge-amber"
          >
            {imageBlock}
          </Link>
        ) : (
          imageBlock
        )}

        {/* Title block overlapping the image's left edge */}
        <div
          className="absolute bottom-5 left-0 z-10 max-w-[62%] sm:bottom-7"
          style={{ transform: "translateZ(36px)" }}
        >
          {project.featured && (
            <span className="mb-2 inline-flex items-center gap-1 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-forge-amber">
              <Star aria-hidden="true" className="h-3 w-3" />
              Featured
            </span>
          )}
          {primaryUrl ? (
            <Link
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forge-amber"
            >
              {titleText}
            </Link>
          ) : (
            titleText
          )}
          <span
            aria-hidden="true"
            className="mt-3 block h-[3px] w-24 bg-forge-amber sm:w-32"
          />
          <span
            aria-hidden="true"
            className="mt-2.5 block font-mono text-sm tracking-[0.2em] text-forge-body"
          >
            {num}
          </span>
          <span aria-hidden="true" className="mt-1 block text-sm text-forge-mute">
            →
          </span>
          {showGithubLink && (
            <Link
              href={project.githubUrl as string}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block font-mono text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-forge-mute transition-colors hover:text-forge-amber focus-visible:text-forge-amber"
            >
              GitHub →
            </Link>
          )}
        </div>
      </div>
    </li>
  );
}

export function WorkList({ projects }: { projects: WorkListProject[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="relative isolate overflow-x-clip">
      {/* Giant watermark behind the tiles, Yasio-style */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-0 -z-10 select-none font-display text-[26vw] font-bold uppercase leading-none tracking-tight text-white/[0.025] lg:text-[13rem]"
      >
        Work
      </span>
      <ol className="list-none">
        {projects.map((project, index) => (
          <WorkTile
            key={project._id}
            project={project}
            index={index}
            dimmed={activeIndex !== null && activeIndex !== index}
            onActiveChange={(active) =>
              setActiveIndex(active ? index : null)
            }
          />
        ))}
      </ol>
    </div>
  );
}
