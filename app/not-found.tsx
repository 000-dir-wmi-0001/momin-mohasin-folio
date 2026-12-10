import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Compass } from "lucide-react";

const NOT_FOUND_TITLE = "Page Not Found";
const NOT_FOUND_DESCRIPTION = "The page you're looking for doesn't exist or has been moved.";

export const metadata: Metadata = {
  title: NOT_FOUND_TITLE,
  description: NOT_FOUND_DESCRIPTION,
  robots: {
    index: false,
    follow: false,
  },
  // Explicitly override every top-level key the root layout defines —
  // Next.js inherits any key a segment doesn't set of its own, so leaving
  // these out would silently pull in the homepage's canonical/OG/Twitter
  // data onto a 404 page.
  alternates: {},
  openGraph: {
    title: NOT_FOUND_TITLE,
    description: NOT_FOUND_DESCRIPTION,
  },
  twitter: {
    title: NOT_FOUND_TITLE,
    description: NOT_FOUND_DESCRIPTION,
  },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[70vh] w-full items-center justify-center overflow-hidden px-4 py-20 md:px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="bg-blueprint mask-fade absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-1/2 h-72 w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px]" />
      </div>

      <div className="relative max-w-md text-center">
        <div className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-muted/50 px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground shadow-[0_0_30px_-20px_var(--primary)]">
          <Compass className="mr-1.5 h-3.5 w-3.5 shrink-0 text-primary" />
          Error 404
        </div>
        <h1 className="font-display mb-4 text-balance text-4xl font-bold tracking-[-0.04em] md:text-5xl">
          Page not found
        </h1>
        <p className="mb-8 leading-relaxed text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or may have been
          moved.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="gap-2">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/projects">View Projects</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
