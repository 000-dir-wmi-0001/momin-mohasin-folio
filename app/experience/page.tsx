import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ExperienceList from "@/components/ExperienceList";
import { Button } from "@/components/ui/button";
import { generateHreflangTags } from "@/lib/seo-utils";

// Re-render daily so the "1 yr 6 mos so far" tenure badges stay current.
export const revalidate = 86400;

const title = "Experience - Senior Software Engineer";
const description =
  "Work experience of Momin Mohasin, Senior Software Engineer: full-stack roles at Brilliantech Software, TECHONSY Software, and MarkGenic Software building React, Next.js, Angular, NestJS, and FastAPI applications.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://momin-mohasin.me/experience",
    ...generateHreflangTags("/experience"),
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://momin-mohasin.me/experience",
    title,
    description,
    siteName: "Momin Mohasin Portfolio",
    images: [
      {
        url: "/og-momin.png",
        width: 1200,
        height: 630,
        alt: "Momin Mohasin - Senior Software Engineer Experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-momin.png"],
    creator: "@mominmohasin",
  },
};

export default function ExperiencePage() {
  return (
    <section className="relative mt-6 w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 overflow-hidden">
        <div className="bg-blueprint mask-fade absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-0 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 py-8 md:px-6 md:py-14">
        <div className="mb-10 text-center">
          <p className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-primary">
            Career
          </p>
          <h1 className="font-display mb-3 text-balance text-3xl font-bold tracking-[-0.03em] md:text-4xl lg:text-5xl">
            Experience
          </h1>
          <p className="mx-auto max-w-xl text-sm text-muted-foreground md:text-base">
            Where I&apos;ve worked and what I&apos;ve built along the way.
          </p>
        </div>

        <ExperienceList />

        <div className="mt-12 flex justify-center">
          <Button asChild variant="outline">
            <Link href="/projects" className="flex items-center gap-2">
              See the projects
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
