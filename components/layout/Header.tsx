"use client";

import React from "react";
import { ModeToggle } from "@/components/theme-toggle";
import Link from "next/link";
import { Button } from "../ui/button";
import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ScrollProgress from "@/components/ScrollProgress";

const Header = () => {
  const items = [
    { name: "Home", link: "/" },
    { name: "Experience", link: "/experience" },
    { name: "Projects", link: "/projects" },
    { name: "Contact", link: "/contact" },
  ];

  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`sticky top-0 z-50 w-full font-mono border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 md:backdrop-blur-xl supports-backdrop-filter:bg-background/60 ${
        scrolled
          ? "border-border/80 bg-background/85 shadow-[0_16px_50px_-32px_rgba(0,0,0,0.65)]"
          : "border-border/60 bg-background/90 md:bg-background/75"
      }`}
    >
      <ScrollProgress />

      <nav
        aria-label="Main navigation"
        className={`mx-auto flex w-full max-w-7xl items-center justify-between px-4 transition-[height] duration-300 sm:px-6 ${
          scrolled ? "h-14 lg:h-16" : "h-16 lg:h-18"
        }`}
      >
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative w-9 h-9 lg:w-10 lg:h-10 shrink-0 overflow-hidden rounded-full ring-1 ring-border transition-all duration-300 group-hover:ring-primary/50 group-hover:ring-2 group-hover:shadow-[0_0_24px_-6px_var(--primary)]">
            <Image
              src="/momin-2.jpeg"
              alt="Momin Mohasin"
              fill
              sizes="40px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-background bg-foreground" />
          </div>

          <span className="flex flex-col leading-none">
            <span
              className="font-display text-[15px] font-semibold tracking-tight transition-colors group-hover:text-primary lg:text-lg"
              aria-label="Momin Mohasin"
            >
              Momin Mohasin
            </span>
            <span className="mt-1 hidden text-[9px] font-medium uppercase tracking-[0.22em] text-muted-foreground lg:block">
              Senior Software Engineer
            </span>
          </span>
        </Link>

        {/* Nav Links (Desktop) */}
        <ul className="hidden sm:flex items-center gap-1 rounded-full border border-border/70 bg-muted/30 p-1 shadow-inner shadow-background/40">
          {items.map((item) => {
            const isActive = pathname === item.link;
            return (
              <li key={item.name} className="relative">
                <Link
                  href={item.link}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative z-10 block px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-300 ${
                    isActive
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-primary to-primary/85 shadow-[0_6px_20px_-8px_var(--primary)]"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mobile Menu */}
          <div className="sm:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="icon" variant="outline" aria-label="Open menu">
                  <Menu className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-40">
                {items.map((item) => (
                  <DropdownMenuItem key={item.name} asChild>
                    <Link
                      href={item.link}
                      className={
                        pathname === item.link
                          ? "text-primary font-semibold"
                          : ""
                      }
                      aria-current={pathname === item.link ? "page" : undefined}
                    >
                      {item.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Theme Toggle */}
          <ModeToggle />
        </div>
      </nav>
    </div>
  );
};

export default Header;
