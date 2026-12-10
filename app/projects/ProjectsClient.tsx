"use client";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { motion, Variants } from "motion/react";
import { Button } from "@/components/ui/button";
import StatusBadge from "@/components/ui/StatusBadge";
import { InlineTabs } from "@/components/ui/InlineTab";
import { useEffect, useRef, useState } from "react";
import { generateProjectMetadata, projectSlug } from "@/lib/seo-utils";
import { cn } from "@/lib/utils";

const container: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};
export type ProjectStatus =
  | "completed"
  | "inprogress"
  | "published"
  | "planned";

export type ProjectType =
  | "web"
  | "frontend"
  | "backend"
  | "fullstack"
  | "android";

export type ProjectCategory = "personal" | "company";

interface BaseProject {
  name: string;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  type?: ProjectType;
}

/* -------- Personal Project -------- */
export interface PersonalProject extends BaseProject {
  category: "personal";
  purpose?: string;
  keyFeatures?: string[];
  link?: string;
}

/* -------- Company Project -------- */
export interface CompanyProject extends BaseProject {
  category: "company";
  company?: string;
  client?: string;
  role: string;
  responsibilities: string[];
  integrations?: string[];
  features?: string[];
  tools?: string[];
  impact?: string;
  link?: string;
}
export const companyProjects: CompanyProject[] = [
  {
    name: "Vendor Verification & Fraud Detection Platform",
    category: "company",
    company: "Brilliantech Software Pvt Ltd",
    client: "",
    role: "Full-Stack Developer (Lead)",
    type: "web",
    status: "completed",

    description:
      "A secure vendor verification and fraud detection platform that enables users to register, verify identity, and connect with trusted entities to securely share sensitive financial data such as banking details. The system uses encrypted, access-controlled data exchange, real-time notifications, and advanced security mechanisms to minimize fraud and ensure trusted business interactions.",

    technologies: [
      "Next.js",
      "NestJS",
      "Node.js",
      "PostgreSQL",
      "TypeORM",
      "Tailwind CSS",
      "WebSockets",
      "REST APIs",
      "AWS EC2",
      "AWS RDS",
      "AWS S3",
    ],

    integrations: [
      "Stripe",
      "Twilio Verify",
      "SendGrid",
      "Calendly",
      "Zoom",
      "Address Auto-Suggest API",
    ],

    tools: ["Git", "GitHub", "Postman", "VS Code", "Vercel", "AWS"],

    responsibilities: [
      "Led end-to-end development including backend architecture using NestJS and frontend using Next.js",
      "Designed relational database schema using PostgreSQL and TypeORM",
      "Deployed backend services on AWS EC2 and managed PostgreSQL database via AWS RDS",
      "Deployed frontend applications and dashboards on Vercel with domain and subdomain configuration",
      "Configured domain routing and subdomain architecture for seamless frontend-backend communication",
      "Implemented secure authentication with HTTP-only cookies, CSRF protection, double authentication, and silent token rotation",
      "Implemented token blacklisting and secure session management",
      "Built real-time notification system for admins and vendors using WebSockets",
      "Integrated third-party services including Stripe, Twilio Verify, SendGrid, Calendly, and Zoom",
      "Designed and implemented subscription-based payment system",
      "Implemented secure file uploads using AWS S3 presigned URLs",
      "Used public IDs instead of sequential IDs to prevent enumeration attacks",
      "Ensured scalability, security, and performance optimization across the system",
    ],

    features: [
      "Vendor identity verification and onboarding",
      "Secure and encrypted financial data sharing",
      "Real-time notifications using WebSockets",
      "Fraud detection and validation mechanisms",
      "Role-based authentication and authorization",
      "Subscription and payment management system",
      "Secure file upload via presigned URLs",
      "Domain and subdomain-based architecture",
      "Public ID-based resource access for enhanced security",
    ],

    impact:
      "Delivered a production-ready, secure platform with scalable cloud deployment that reduces fraud risk and enables trusted financial data exchange between vendors, improving transparency and operational efficiency.",

    link: "/",
  },
  {
    name: "Ad Monetization Platform",
    category: "company",
    company: "Brilliantech Software Pvt Ltd",
    client: "",
    role: "Full-Stack Developer (Lead)",
    type: "web",
    status: "completed",

    description:
      "A customer-centric ad monetization platform designed to deliver targeted advertisements directly to end users at the point of purchase. Businesses can create and manage campaigns that run across POS systems, digital cubes, mobile devices, tablets, PCs, and smart TVs, ensuring real-time and context-aware ad delivery when customers are actively buying.",

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Sequelize",
      "Tailwind CSS",
      "Server-Sent Events (SSE)",
      "REST APIs",
    ],

    integrations: ["Razorpay", "Cashfree Payments", "Authentication System"],

    tools: ["Git", "GitHub", "Vercel", "Postman", "VS Code"],

    responsibilities: [
      "Developed responsive UI for creating and managing ad campaigns",
      "Built and integrated REST APIs with real-time updates using SSE",
      "Implemented secure authentication and role-based access control",
      "Integrated payment gateways (Razorpay and Cashfree)",
      "Optimized performance and ensured SEO-friendly rendering",
      "Led development and managed team collaboration",
    ],

    features: [
      "Direct-to-customer ad delivery at point of purchase",
      "Multi-device ad support (POS, cubes, mobile, tablet, TV, PC)",
      "Real-time campaign updates",
      "Centralized dashboard for ad management",
      "Payment-enabled campaign activation",
      "Scalable architecture",
    ],

    impact:
      "Enabled businesses to influence customer decisions in real-time by displaying targeted ads exactly where purchases happen, increasing conversion rates and enhancing in-store digital engagement.",

    link: "/",
  },
  {
    name: "Canextgen",
    category: "company",
    company: "Freelance",
    client: "Canextgen",
    role: "Full-Stack Developer",
    type: "web",
    status: "completed",

    description:
      "A responsive, SEO-optimized production website developed and deployed using Next.js and TypeScript, hosted on a custom domain through Vercel.",

    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Web3Forms"],

    tools: ["Git", "GitHub", "Vercel"],

    responsibilities: [
      "Developed and deployed a responsive, SEO-optimized production website using Next.js and TypeScript",
      "Configured custom domain hosting and deployment pipeline through Vercel",
      "Implemented structured metadata and semantic markup for search engine visibility",
    ],
  },
  {
    name: "Everlogic Consulting",
    category: "company",
    company: "Freelance",
    client: "Everlogic Consulting",
    role: "Full-Stack Developer",
    type: "fullstack",
    status: "completed",

    description:
      "A full-stack production application with authentication, dashboard modules, REST APIs, and database models, built and deployed for a consulting business.",

    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Web3Forms"],

    tools: ["Git", "GitHub", "Vercel", "Postman"],

    responsibilities: [
      "Built and deployed a full-stack production application with authentication and role-based dashboard modules",
      "Designed REST APIs and database models to support consulting workflows",
      "Deployed and configured hosting on a custom domain through Vercel",
    ],
  },
  {
    name: "BeVerifyd",
    category: "company",
    company: "Freelance",
    client: "BeVerifyd",
    role: "Full-Stack Developer",
    type: "web",
    status: "completed",

    description:
      "A responsive production web application with modern UI, third-party API integrations, and database services, deployed on a custom domain.",

    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Web3Forms"],

    tools: ["Git", "GitHub", "Vercel"],

    responsibilities: [
      "Developed and deployed a responsive production web application with a modern UI",
      "Integrated third-party APIs and database services for core functionality",
      "Configured and deployed the application on a custom domain",
    ],
  },
  {
    name: "LinkCode LMS & Admin Portal",
    category: "company",
    company: "TECHONSY Software Pvt Ltd",
    role: "Software Engineer",
    description:
      "Enterprise-grade Learning Management System and administrative portal used to manage student training, attendance, payments, academic performance, and placement workflows.",
    technologies: ["Angular", "TypeScript", "Node.js", "REST APIs", "MongoDB"],
    integrations: [
      "Payment Gateway",
      "Zoom SDK",
      "Email Notifications",
      "Student Attendance System",
    ],
    tools: ["Git", "GitHub", "Postman", "AWS", "Jira"],
    responsibilities: [
      "Developed LMS modules for students and administrators",
      "Implemented attendance, fee tracking, and reporting APIs",
      "Optimized performance for concurrent users across batches",
      "Ensured secure handling of academic and financial data",
    ],
    impact:
      "Actively used by 12,500+ students across multiple training programs.",
    status: "completed",
    type: "fullstack",
    link: "https://app.linkcode.in",
  },
  {
    name: "Sadhguru Tiles & Marbles - Digital Catalog Platform",
    category: "company",
    company: "Freelance",
    client: "Sadhguru Tiles & Marbles, Pune",
    role: "Full-Stack Developer",

    description:
      "A commercial digital storefront and product catalog platform for a premium tiles and bathware supplier, designed to showcase collections, authorized brands, and drive in-store visits.",

    type: "web",
    status: "completed",

    technologies: [
      "Angular",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "REST APIs",
    ],

    integrations: [
      "Brand Catalog Assets",
      "Google Maps Location Integration",
      "Authentication System",
    ],

    tools: ["Git", "GitHub", "Vercel", "Postman"],

    responsibilities: [
      "Developed responsive UI for showcasing tile and bathware collections",
      "Integrated brand-wise product catalogs and digital assets",
      "Implemented authentication and structured navigation flows",
      "Optimized UI for performance and SEO-friendly rendering",
    ],

    impact:
      "Enabled customers to explore curated product collections and brands online before visiting the physical showroom (O2O experience).",

    link: "https://sg-tiles.vercel.app/",
  },
];

const projects = [
  {
    name: "RupeeFlow",
    category: "personal",
    description:
      "RupeeFlow is a privacy-first personal finance app for planning monthly income, tracking where every rupee goes, and keeping all financial data on the user's own device.",
    purpose:
      "Give people a clear monthly view of their money without handing their financial data to a server.",
    keyFeatures: [
      "Dashboard with a month-at-a-glance overview",
      "Transaction tracking for income and expenses",
      "Monthly budget planning",
      "Spending reports",
      "Local-first storage: data never leaves the device",
      "Installable PWA with offline support",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "IndexedDB",
      "PWA",
      "Service Workers",
      "Zod",
    ],
    status: "completed",
    type: "web",
    link: "https://rupees-flow.vercel.app/",
  },
  {
    name: "m Chat",
    category: "personal",
    description:
      "m Chat is a privacy-focused, temporary chat platform designed for short-lived conversations without message persistence or data storage.",
    purpose:
      "Provide a lightweight and safe environment for ephemeral conversations without leaving digital traces.",
    keyFeatures: [
      "Temporary chat rooms",
      "Ephemeral messages that auto-delete after session ends",
      "No message storage or conversation history",
      "Clear safety guidelines against sharing sensitive information",
      "Minimal, distraction-free interface",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "WebSockets",
      "Real-Time Communication",
    ],
    status: "completed",
    type: "web",
    link: "https://mchat.momin-mohasin.me/",
  },

  {
    name: "KarLo",
    category: "personal",
    description:
      "KarLo is a location-aware To-Do and reminder platform branded as 'Apna Reminder Dost', designed to trigger reminders based on real-world location context.",
    purpose:
      "Help users remember tasks exactly when and where they matter most using geofencing.",
    keyFeatures: [
      "Geofenced reminders based on user location",
      "Smart notifications triggered by proximity",
      "Fast task creation with minimal user input",
      "Designed for commuters and modern multitaskers",
    ],
    technologies: [
      "React.js",
      "FastAPI",
      "PostgreSQL",
      "Alembic",
      "Google Maps API",
      "Geolocation Services",
    ],
    status: "completed",
    type: "fullstack",
    link: "https://karlo.momin-mohasin.me/",
  },
  {
    name: "m_share",
    category: "personal",
    description:
      "m_share is a secure, read-only code-sharing platform built for developers who need privacy-first snippet sharing with strict access control and anti-leak measures.",
    purpose:
      "Enable secure and controlled sharing of code snippets without risking unauthorized redistribution.",
    keyFeatures: [
      "Authenticated access with granular permissions",
      "Invisible watermarking to discourage screenshots and leaks",
      "Ephemeral code snippets with automatic expiration",
      "Minimalist monochrome UI with syntax highlighting",
      "No analytics, tracking, or third-party integrations",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "Authentication",
      "Secure Access Control",
    ],
    status: "inprogress",
    type: "web",
    link: "https://mshare.momin-mohasin.me/",
  },

  {
    name: "Sad Guru Tiles",
    category: "personal",
    description:
      "A professional business website built for a tiles company, showcasing products and services with a modern responsive design.",
    technologies: [
      "Angular.js",
      "Express.js",
      "TailwindCSS",
      "Node.js",
      "MongoDB",
      "REST APIs",
      "Google Gemini API",
    ],
    status: "completed",
    link: "https://sg-tiles.vercel.app/",
  },
  {
    name: "Scroll Screen Blocker (Android)",
    category: "personal",
    description:
      "StopScroll: An Android app to block addictive content like Reels and Shorts, empowering users to regain control over screen time with content blocking, usage tracking, and customizable controls.",
    technologies: ["Android", "Java", "XML"],
    status: "published",
    link: "https://play.google.com/store/apps/details?id=com.uma.scrollblock&pli=1",
  },
  {
    name: "Note App (Python)",
    category: "personal",
    description:
      "A simple and efficient note-taking application built with Python Flask framework for managing notes with CRUD functionality.",
    technologies: [
      "Python",
      "Flask",
      "JavaScript",
      "SQLite",
      "HTML",
      "CSS",
      "TailwindCSS",
    ],
    status: "completed",
  },
  {
    name: "Tasky",
    category: "personal",
    description:
      "Tasky is a basic task management application built with Django, featuring user authentication, task creation, updates, and deletion. It allows users to manage their profiles and stay organized.",
    technologies: [
      "Django",
      "JavaScript",
      "SQLite",
      "Bootstrap",
      "HTML",
      "CSS",
    ],
    status: "completed",
  },

  {
    name: "MBook - Audiobook App",
    category: "personal",
    description:
      "An Android app for audiobook lovers, providing browsing, listening, offline mode, bookmarks, and progress tracking. Designed for commuters and self-learners who prefer audio content.",
    technologies: ["Android", "Java", "Firebase"],
    status: "completed",
  },
  {
    name: "Mtask - Task Management System",
    category: "personal",
    description:
      "A full-featured task management system built with Django, supporting authentication, task categories, assignment, progress tracking, user roles, collaboration, and notifications.",
    technologies: [
      "Django",
      "SQLite",
      "Bootstrap",
      "HTML",
      "CSS",
      "JavaScript",
      "Django Rest Framework",
    ],
    status: "completed",
  },
  {
    name: "MCrouchet",
    category: "personal",
    description:
      "An e-commerce Android application for crochet enthusiasts. Features include product browsing, secure login, cart, payment gateway, and an admin panel for managing content and orders.",
    technologies: ["Android", "Java", "XML", "Firebase"],
    status: "completed",
  },
  {
    name: "MTimer",
    category: "personal",
    description:
      "A simple Android timer app with background functionality, customizable alerts, and notifications for time-sensitive tasks. Supports multiple timers and runs even when the app is closed.",
    technologies: ["Android", "Java", "XML"],
    status: "completed",
  },
  {
    name: "Recipe Finder",
    category: "personal",
    description:
      "An Android app that helps users discover recipes using Gemini API. Built in Java, it allows searching and exploring a variety of recipes with ease.",
    technologies: ["Android", "Java", "XML", "Firebase", "Gemini API"],
    status: "completed",
  },
  {
    name: "Mtube",
    category: "personal",
    description:
      "A React.js web application that integrates with the YouTube API to allow users to search, browse, and watch videos in a modern UI.",
    technologies: ["React.js", "tailwindcss", "YouTube API"],
    status: "completed",
  },
  {
    name: "MNovels",
    category: "personal",
    description:
      "An Android app built in Java for reading novels and books with a clean and user-friendly interface for book lovers.",
    technologies: ["Android", "Java", "XML", "Firebase"],
    status: "completed",
  },
];

const MotionCard = motion(Card);
type ProjectTab = "company" | "personal";

const DEFAULT_TAB: ProjectTab = "company";
const isProjectTab = (value: string | null): value is ProjectTab =>
  value === "company" || value === "personal";

// Which tab holds each card, so /projects#<slug> can open the right one.
const tabBySlug = new Map<string, ProjectTab>();
companyProjects.forEach((p) => tabBySlug.set(projectSlug(p.name), "company"));
projects.forEach((p) => tabBySlug.set(projectSlug(p.name), "personal"));

const coverGradients = [
  "from-primary/15 via-muted/40 to-card",
  "from-muted via-muted/40 to-card",
  "from-primary/10 via-muted/30 to-card",
  "from-muted/80 via-muted/30 to-card",
  "from-primary/20 via-muted/40 to-card",
];

function ProjectCover({
  name,
  index,
  meta,
}: {
  name: string;
  index: number;
  meta: string;
}) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={cn(
        "relative -mt-6 h-24 overflow-hidden border-b border-border/60 bg-gradient-to-br",
        coverGradients[index % coverGradients.length]
      )}
    >
      <div className="surface-grid absolute inset-0 opacity-20" />
      <div className="absolute -right-10 -top-12 size-32 rounded-full bg-background/30 blur-2xl" />
      <div className="relative flex h-full items-end justify-between p-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">
            {meta}
          </p>
          <p className="font-display mt-1 text-2xl font-semibold tracking-tight text-foreground/85">
            {initials}
          </p>
        </div>
        <span className="font-mono text-[10px] tracking-widest text-foreground/40">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

/**
 * Generates metadata for a project for SEO purposes
 * This function creates unique metadata for each project that can be used
 * for social sharing, search engine optimization, and structured data
 */
function getProjectMetadata(
  project: Pick<BaseProject, "name" | "description" | "technologies">
) {
  return generateProjectMetadata({
    name: project.name,
    description: project.description,
    technologies: project.technologies,
    url: `/projects#${project.name.toLowerCase().replace(/\s+/g, "-")}`,
  });
}
const Projects = () => {
  const [activeTab, setActiveTab] = useState<ProjectTab>(DEFAULT_TAB);
  // Card to scroll to once its (currently hidden) tab panel is shown.
  const pendingScroll = useRef<string | null>(null);

  const tabs: { title: string; value: ProjectTab }[] = [
    { title: "Company & Clients", value: "company" },
    { title: "Personal", value: "personal" },
  ];

  // The URL is the source of truth on load and on hash changes:
  //   /projects?tab=personal  -> Personal tab
  //   /projects#rupeeflow     -> the tab holding that card, scrolled into view
  // Read after hydration (not during render) so the server HTML, which
  // always shows the default tab, matches the first client render.
  useEffect(() => {
    const syncFromUrl = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const hashTab = hash ? tabBySlug.get(hash) : undefined;
      const param = new URLSearchParams(window.location.search).get("tab");

      if (hashTab) {
        const card = document.getElementById(hash);
        if (card && !card.closest("[hidden]")) {
          card.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          pendingScroll.current = hash;
          setActiveTab(hashTab);
        }
      } else if (isProjectTab(param)) {
        setActiveTab(param);
      }
    };

    syncFromUrl();
    window.addEventListener("hashchange", syncFromUrl);
    return () => window.removeEventListener("hashchange", syncFromUrl);
  }, []);

  // After a tab switch triggered by a #hash, scroll to the now-visible card.
  useEffect(() => {
    const id = pendingScroll.current;
    if (!id) return;
    pendingScroll.current = null;
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [activeTab]);

  const changeTab = (tab: ProjectTab) => {
    setActiveTab(tab);
    const url = new URL(window.location.href);
    if (tab === DEFAULT_TAB) url.searchParams.delete("tab");
    else url.searchParams.set("tab", tab);
    url.hash = "";
    window.history.replaceState(null, "", url);
  };

  return (
    <>
      <section className="relative mt-6 w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-96 overflow-hidden">
          <div className="bg-blueprint mask-fade absolute inset-0 opacity-40" />
          <div className="absolute left-1/2 top-0 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[110px]" />
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="relative mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-14"
        >
          <div className="mb-10 text-center">
            <p className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-primary">
              Selected Work
            </p>
            <h1 className="font-display mb-3 text-balance text-3xl font-bold tracking-[-0.03em] md:text-4xl lg:text-5xl">
              Projects
            </h1>
            <p className="mx-auto max-w-xl text-sm text-muted-foreground md:text-base">
              A mix of client, company, and personal engineering work.
            </p>
          </div>
          <div className="w-full justify-center items-center">
            <InlineTabs
              tabs={tabs}
              activeTab={activeTab}
              onChange={changeTab}
            />

            {/* Both panels stay in the HTML so crawlers see every project and
                /projects#<slug> anchors exist; the inactive one is hidden. */}
            <div className="mt-10" hidden={activeTab !== "company"}>
                {companyProjects.length > 0 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {companyProjects.map((project, index) => {
                      const metadata = getProjectMetadata(project);
                      return (
                        <MotionCard
                          key={project.name}
                          id={projectSlug(project.name)}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4 }}
                          whileHover={{ y: -4 }}
                          className="group flex scroll-mt-28 flex-col overflow-hidden rounded-2xl border-border/60 transition-[border-color,box-shadow] duration-300 hover:border-primary/30 hover:shadow-[0_28px_80px_-55px_var(--primary)]"
                          data-project-name={project.name}
                          data-project-title={metadata.title}
                          data-project-description={metadata.description}
                        >
                        <ProjectCover
                          name={project.name}
                          index={index}
                          meta={project.company ?? project.role ?? "Client work"}
                        />

                        {/* ---------- Header ---------- */}
                        <CardHeader>
                          <CardTitle className="font-display text-base font-semibold transition-colors group-hover:text-primary">
                            {project.name}
                          </CardTitle>

                          <CardDescription className="text-sm flex flex-wrap items-center gap-1.5 mt-1">
                            {project.company && (
                              <>
                                <span className="font-medium text-foreground">
                                  {project.company}
                                </span>
                                <span className="text-border">•</span>
                              </>
                            )}
                            {project.client && (
                              <>
                                <span className="text-muted-foreground text-xs">for {project.client}</span>
                                <span className="text-border">•</span>
                              </>
                            )}
                            <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-primary/10 text-primary">
                              {project.role}
                            </span>
                          </CardDescription>
                        </CardHeader>

                        {/* ---------- Content ---------- */}
                        <CardContent className="space-y-4 text-sm">
                          <p className="text-muted-foreground leading-relaxed">
                            {project.description}
                          </p>

                          {/* Technologies */}
                          <div>
                            <p className="font-medium mb-1.5 text-xs uppercase tracking-wide text-muted-foreground">Tech Stack</p>
                            <ul className="flex flex-wrap gap-1.5">
                              {project.technologies.map((tech) => (
                                <li
                                  key={tech}
                                  className="rounded-md bg-muted/60 px-2 py-0.5 text-xs font-medium"
                                >
                                  {tech}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Integrations */}
                          {project.integrations && (
                            <div>
                              <p className="font-medium mb-1.5 text-xs uppercase tracking-wide text-muted-foreground">Integrations</p>
                              <ul className="list-disc pl-4 text-muted-foreground space-y-0.5">
                                {project.integrations.map((item) => (
                                  <li key={item}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Responsibilities */}
                          <div>
                            <p className="font-medium mb-1.5 text-xs uppercase tracking-wide text-muted-foreground">Responsibilities</p>
                            <ul className="list-disc pl-4 text-muted-foreground space-y-0.5">
                              {project.responsibilities
                                .slice(0, 3)
                                .map((item) => (
                                  <li key={item}>{item}</li>
                                ))}
                            </ul>
                          </div>

                          {/* Features */}
                          {project.features && (
                            <div>
                              <p className="font-medium mb-1.5 text-xs uppercase tracking-wide text-muted-foreground">Key Features</p>
                              <ul className="list-disc pl-4 text-muted-foreground space-y-0.5">
                                {project.features.map((item) => (
                                  <li key={item}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Tools */}
                          {project.tools && (
                            <div>
                              <p className="font-medium mb-1.5 text-xs uppercase tracking-wide text-muted-foreground">Tools</p>
                              <ul className="flex flex-wrap gap-1.5">
                                {project.tools.map((tool) => (
                                  <li
                                    key={tool}
                                    className="rounded-md bg-muted/60 px-2 py-0.5 text-xs font-medium"
                                  >
                                    {tool}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Impact */}
                          {project.impact && (
                            <div className="text-xs text-foreground bg-muted/50 rounded-lg border-l-2 border-foreground/40 pl-2.5 py-2">
                              {project.impact}
                            </div>
                          )}
                        </CardContent>

                        {/* ---------- Footer ---------- */}
                        <CardFooter className="mt-auto">
                          <StatusBadge status={project.status} />

                          {project.link && (
                            <CardAction className="ml-auto">
                              <Button asChild variant="outline" size="sm">
                                <a
                                  href={project.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  View
                                </a>
                              </Button>
                            </CardAction>
                          )}
                        </CardFooter>
                      </MotionCard>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center text-muted-foreground py-12">
                    No company projects available at the moment.
                  </div>
                )}
            </div>

            <div className="mt-10" hidden={activeTab !== "personal"}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {projects.map((project, index) => {
                    const metadata = getProjectMetadata(project);
                    return (
                      <MotionCard
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        whileHover={{ y: -4 }}
                        key={project.name}
                        id={projectSlug(project.name)}
                        className="group flex scroll-mt-28 flex-col overflow-hidden rounded-2xl border-border/60 transition-[border-color,box-shadow] duration-300 hover:border-primary/30 hover:shadow-[0_28px_80px_-55px_var(--primary)]"
                        data-project-name={project.name}
                        data-project-title={metadata.title}
                        data-project-description={metadata.description}
                      >
                      <ProjectCover
                        name={project.name}
                        index={index}
                        meta={project.type ?? "Personal project"}
                      />
                      <CardHeader>
                        <CardTitle className="font-display text-base font-semibold transition-colors group-hover:text-primary">
                          {project.name}
                        </CardTitle>

                        <CardDescription className="leading-relaxed">{project.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-1">
                        <ul className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-md bg-muted/60 px-2 py-0.5 text-xs font-medium"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                      <CardFooter className="mt-auto">
                        <StatusBadge status={project.status} />

                        {project.link && (
                          <CardAction className="ml-auto">
                            <Button asChild variant={"outline"} size={"sm"}>
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="no-underline text-sm font-medium"
                              >
                                View
                              </a>
                            </Button>
                          </CardAction>
                        )}
                      </CardFooter>
                    </MotionCard>
                    );
                  })}
                </div>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default Projects;
