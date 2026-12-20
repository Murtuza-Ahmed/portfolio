"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ForgeEyebrow,
  ForgeReveal,
  ForgeSectionHeader,
} from "@/components/forge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Star,
  FolderOpen,
  AlertCircle,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import { WorkList } from "@/components/work-list";
import type { Project } from "@/lib/types";

const PAGE_LIMIT = 6;

type SortOption = "newest" | "oldest" | "title";

const SKELETON_CASCADE = ["lg:ml-0", "lg:ml-[29%]", "lg:ml-[58%]"] as const;

function ProjectSkeleton({ index }: { index: number }) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full lg:w-[42%] ${SKELETON_CASCADE[index % 3]} ${
        index === 0 ? "" : "mt-16 lg:mt-14"
      }`}
    >
      <Skeleton className="ml-[14%] aspect-[16/9] w-[86%] rounded-none bg-white/10 lg:ml-[16%] lg:w-[84%]" />
      <div className="absolute bottom-5 left-0 sm:bottom-7">
        <Skeleton className="h-8 w-40 bg-white/10" />
        <Skeleton className="mt-3 h-[3px] w-24 bg-white/10" />
        <Skeleton className="mt-2.5 h-4 w-8 bg-white/5" />
      </div>
    </div>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [completedRequest, setCompletedRequest] =
    useState<string | null>(null);
  const [requestError, setRequestError] = useState<{
    key: string;
    message: string;
  } | null>(null);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>("newest");
  const [page, setPage] = useState(1);
  const [attempt, setAttempt] = useState(0);
  const [totalItems, setTotalItems] = useState(0);

  const requestKey = `${page}|${featuredOnly}|${sort}|${attempt}`;
  const loading = completedRequest !== requestKey;
  const error =
    requestError?.key === requestKey ? requestError.message : null;

  const loadProjects = useCallback(async (): Promise<
    { list: Project[]; totalItems: number } | { error: string }
  > => {
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(PAGE_LIMIT),
      });
      if (featuredOnly) params.set("featured", "true");
      if (sort === "newest") {
        params.set("sortBy", "createdAt");
        params.set("sortOrder", "desc");
      } else if (sort === "oldest") {
        params.set("sortBy", "createdAt");
        params.set("sortOrder", "asc");
      } else {
        params.set("sortBy", "title");
        params.set("sortOrder", "asc");
      }

      const res = await fetch(`/api/projects?${params.toString()}`);
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to load projects");
      }

      const list = Array.isArray(data.data) ? data.data : [];
      return {
        list,
        totalItems: data.pagination?.totalItems ?? list.length,
      };
    } catch (err) {
      console.error("Failed to fetch projects:", err);
      return {
        error:
          err instanceof Error ? err.message : "Failed to load projects",
      };
    }
  }, [page, featuredOnly, sort]);

  useEffect(() => {
    let ignore = false;
    loadProjects().then((result) => {
      if (ignore) return;
      if ("error" in result) {
        setRequestError({ key: requestKey, message: result.error });
        setProjects([]);
      } else {
        // Page 1 replaces the list; later pages append (Load More)
        setProjects((prev) =>
          page === 1 ? result.list : [...prev, ...result.list],
        );
        setTotalItems(result.totalItems);
      }
      setCompletedRequest(requestKey);
    });
    return () => {
      ignore = true;
    };
  }, [loadProjects, page, requestKey]);

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="forge-hero-glow" />
        <div className="forge-section text-center">
          <ForgeReveal>
            <ForgeEyebrow centered>Portfolio</ForgeEyebrow>
            <h1 className="forge-h1">My Projects</h1>
            <p className="forge-lead forge-lead-center">
              A collection of projects I&apos;ve built — each one managed live
              from my admin panel, showcasing MERN stack development and modern
              web technologies.
            </p>
          </ForgeReveal>
        </div>
      </section>

      {/* Filters */}
      <div className="mx-auto w-full max-w-7xl px-4 pb-20 md:px-6 md:pb-28">
        <ForgeReveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-forge-mute">
              {featuredOnly ? "Featured selection" : "All projects"}
              {!loading && totalItems > 0 && (
                <span className="text-forge-amber"> · {totalItems}</span>
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <div className="forge-card flex rounded-full p-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setFeaturedOnly(false);
                    setPage(1);
                  }}
                  className={
                    !featuredOnly
                      ? "forge-btn-primary px-5 py-2 text-sm"
                      : "rounded-full px-5 py-2 text-sm font-medium text-forge-mute transition-colors hover:text-foreground"
                  }
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFeaturedOnly(true);
                    setPage(1);
                  }}
                  className={
                    featuredOnly
                      ? "forge-btn-primary px-5 py-2 text-sm"
                      : "rounded-full px-5 py-2 text-sm font-medium text-forge-mute transition-colors hover:text-foreground"
                  }
                >
                  <Star className="mr-1 inline h-3 w-3" />
                  Featured
                </button>
              </div>

              <Select
                value={sort}
                onValueChange={(v) => {
                  setSort(v as SortOption);
                  setPage(1);
                }}
              >
                <SelectTrigger
                  className="forge-field w-[160px] rounded-full"
                  aria-label="Sort projects"
                >
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest first</SelectItem>
                  <SelectItem value="oldest">Oldest first</SelectItem>
                  <SelectItem value="title">Title A–Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </ForgeReveal>
      </div>

      {/* Project grid */}
      <div className="mx-auto w-full max-w-7xl px-4 pb-20 md:px-6 md:pb-28">
        {loading && projects.length === 0 ? (
          <div>
            {Array.from({ length: PAGE_LIMIT }).map((_, i) => (
              <ProjectSkeleton key={i} index={i} />
            ))}
          </div>
        ) : error ? (
          <ForgeReveal>
            <div className="forge-card p-12 text-center">
              <AlertCircle className="mx-auto h-10 w-10 text-forge-amber" />
              <div className="mt-4 space-y-1">
                <p className="font-semibold">Couldn&apos;t load projects</p>
                <p className="text-sm text-muted-foreground">{error}</p>
              </div>
              <button
                type="button"
                className="forge-btn-ghost mt-6 px-5 py-2.5 text-sm"
                onClick={() => setAttempt((a) => a + 1)}
              >
                Try again
              </button>
            </div>
          </ForgeReveal>
        ) : projects.length === 0 ? (
          <ForgeReveal>
            <div className="forge-card border-dashed p-12 text-center">
              <FolderOpen className="mx-auto h-10 w-10 text-forge-mute" />
              <div className="mt-4 space-y-1">
                <p className="font-semibold">No projects yet</p>
                <p className="text-sm text-muted-foreground">
                  {featuredOnly
                    ? "No featured projects right now. Try viewing all."
                    : "Projects added from the admin panel will appear here."}
                </p>
              </div>
              {featuredOnly && (
                <button
                  type="button"
                  className="forge-btn-ghost mt-6 px-5 py-2.5 text-sm"
                  onClick={() => {
                    setFeaturedOnly(false);
                    setPage(1);
                  }}
                >
                  Show all projects
                </button>
              )}
            </div>
          </ForgeReveal>
        ) : (
          <>
            <ForgeReveal>
              <WorkList projects={projects} />
            </ForgeReveal>

            {/* Load more */}
            {projects.length < totalItems && (
              <div className="mt-12 text-center">
                {loading ? (
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-forge-mute">
                    Loading more projects...
                  </p>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setPage((p) => p + 1)}
                      className="forge-btn-ghost group px-8 py-3 text-sm"
                    >
                      Load More Projects
                      <ChevronDown className="ml-2 inline h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                    </button>
                    <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-forge-mute">
                      Showing {projects.length} of {totalItems}
                    </p>
                  </>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Call to Action */}
      <section className="relative overflow-hidden">
        <div className="forge-hero-glow" />
        <div className="forge-section text-center">
          <ForgeSectionHeader
            eyebrow="Contact"
            title="Interested in Working Together?"
            lead="I'm always excited to take on new challenges and create amazing digital experiences. Let's discuss your next project!"
          />
          <ForgeReveal delay={100}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="forge-btn-primary">
                Start a Project
              </Link>
              <Link href="/resume" className="forge-btn-ghost">
                View My Resume
              </Link>
            </div>
          </ForgeReveal>
        </div>
      </section>
    </div>
  );
}
