import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";

export const metadata: Metadata = {
  title: "Page not found",
};

/**
 * Branded 404. Lives at app root so unmatched URLs (which bypass the
 * (site) route group) still get the site nav/footer instead of the
 * Next.js default white page. Navigation/Footer need no auth context,
 * so they can render here directly.
 */
export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navigation />
      <main className="relative flex-1 overflow-hidden">
        <div className="forge-hero-glow" aria-hidden="true" />
        <div className="forge-section">
          <p className="font-mono text-sm font-semibold text-forge-mute">
            Lost{" "}
            <span aria-hidden="true" className="text-forge-amber">
              {"/>"}
            </span>
          </p>
          <p
            aria-hidden="true"
            className="mt-6 font-mono text-7xl font-semibold leading-none text-forge-amber sm:text-8xl"
          >
            404
          </p>
          <h1 className="forge-h1 mt-8 max-w-3xl">
            This page doesn&apos;t exist — the work does.
          </h1>
          <p className="forge-lead mt-6 max-w-2xl">
            The link may be old or mistyped. The projects, the lab and the
            resume are all still here.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/" className="forge-btn-primary">
              Back home
            </Link>
            <Link href="/projects" className="forge-btn-ghost">
              See the work
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
