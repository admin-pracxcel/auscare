"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "@/components/primitives/logo";
import { Button } from "@/components/primitives/button";
import { primaryNav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // "Over hero" — transparent header with light text — only on home, only near the top
  const overHero = isHome && !scrolled && !open;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background,border-color,backdrop-filter,color] duration-300",
        open
          ? "bg-paper border-b border-rule/60 text-ink"
          : overHero
            ? "bg-transparent border-b border-transparent text-paper"
            : "bg-paper/85 backdrop-blur-md border-b border-rule/60 text-ink",
      )}
    >
      <div className="mx-auto flex h-16 md:h-20 w-full max-w-7xl items-center justify-between gap-6 px-6 md:px-10">
        <Logo variant={overHero ? "light" : "dark"} />

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative text-[0.92rem] transition-colors",
                overHero
                  ? "text-paper/85 hover:text-paper"
                  : "text-ink-2 hover:text-ink",
              )}
            >
              <span>{item.label}</span>
              <span
                aria-hidden
                className="absolute -bottom-1 left-0 h-px w-0 bg-dawn transition-all duration-300 group-hover:w-full"
              />
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={site.phoneHref}
            className={cn(
              "hidden xl:inline-flex items-center gap-2 text-[0.9rem] transition-colors",
              overHero
                ? "text-paper/85 hover:text-paper"
                : "text-ink-2 hover:text-ink",
            )}
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} />
            <span>{site.phoneDisplay}</span>
          </a>
          <Button
            href={site.bookingUrl}
            size="sm"
            showArrow
            variant={overHero ? "onInk" : "primary"}
          >
            Book
          </Button>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "lg:hidden inline-flex h-10 w-10 items-center justify-center",
            overHero ? "text-paper" : "text-ink",
          )}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "lg:hidden fixed inset-x-0 top-16 md:top-20 bottom-0 z-30 bg-paper transition-all duration-300",
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none",
        )}
      >
        <div className="flex h-full flex-col px-6 pt-8 pb-24">
          <nav className="flex flex-col divide-y divide-rule/60">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-5 text-lg text-ink"
              >
                <span>{item.label}</span>
                <span className="text-dawn text-sm">→</span>
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3">
            <Button href={site.bookingUrl} size="lg" showArrow>
              Book an appointment
            </Button>
            <Button href={site.phoneHref} variant="secondary" size="lg">
              Call {site.phoneDisplay}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
