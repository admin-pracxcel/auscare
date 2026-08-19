"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown, ChevronRight } from "lucide-react";
import { Logo } from "@/components/primitives/logo";
import { Button } from "@/components/primitives/button";
import { primaryNav, site, type NavItem } from "@/lib/site";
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
            <DesktopNavItem key={item.href} item={item} overHero={overHero} />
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
        <div className="flex h-full flex-col px-6 pt-8 pb-24 overflow-y-auto">
          <nav className="flex flex-col divide-y divide-rule/60">
            {primaryNav.map((item) => (
              <MobileNavItem
                key={item.href}
                item={item}
                onNavigate={() => setOpen(false)}
              />
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3 pt-8">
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

function MobileNavItem({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = !!item.children?.length;

  return (
    <div>
      <div className="flex items-center">
        <Link
          href={item.href}
          onClick={onNavigate}
          className="flex-1 py-5 text-lg text-ink"
        >
          {item.label}
        </Link>
        {hasChildren && (
          <button
            type="button"
            aria-label={`${expanded ? "Collapse" : "Expand"} ${item.label} submenu`}
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
            className="ml-2 inline-flex h-11 w-11 items-center justify-center text-ink-2"
          >
            <ChevronDown
              className={cn(
                "h-5 w-5 transition-transform duration-300",
                expanded && "rotate-180",
              )}
              strokeWidth={1.75}
              aria-hidden
            />
          </button>
        )}
      </div>
      {hasChildren && (
        <div
          className={cn(
            "grid overflow-hidden transition-all duration-300",
            expanded
              ? "grid-rows-[1fr] opacity-100 pb-5"
              : "grid-rows-[0fr] opacity-0",
          )}
        >
          <ul className="min-h-0 space-y-4 pl-4">
            {item.children!.map((child) => (
              <li key={child.href}>
                <MobileSubItem item={child} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function MobileSubItem({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = !!item.children?.length;

  return (
    <div>
      <div className="flex items-center">
        <Link
          href={item.href}
          onClick={onNavigate}
          className="flex-1 text-base text-ink-2 hover:text-ink"
        >
          {item.label}
        </Link>
        {hasChildren && (
          <button
            type="button"
            aria-label={`${expanded ? "Collapse" : "Expand"} ${item.label} submenu`}
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
            className="ml-2 inline-flex h-8 w-8 items-center justify-center text-ink-3"
          >
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-300",
                expanded && "rotate-180",
              )}
              strokeWidth={1.75}
              aria-hidden
            />
          </button>
        )}
      </div>
      {hasChildren && (
        <div
          className={cn(
            "grid overflow-hidden transition-all duration-300",
            expanded
              ? "grid-rows-[1fr] opacity-100 pt-3 pb-1"
              : "grid-rows-[0fr] opacity-0",
          )}
        >
          <ul className="min-h-0 space-y-3 pl-4">
            {item.children!.map((grand) => (
              <li key={grand.href}>
                <Link
                  href={grand.href}
                  onClick={onNavigate}
                  className="block text-[0.95rem] text-ink-3 hover:text-ink"
                >
                  {grand.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function DesktopNavItem({
  item,
  overHero,
}: {
  item: NavItem;
  overHero: boolean;
}) {
  const [openMenu, setOpenMenu] = useState(false);
  const hasChildren = !!item.children?.length;

  return (
    <div
      className="relative"
      onMouseEnter={() => hasChildren && setOpenMenu(true)}
      onMouseLeave={() => setOpenMenu(false)}
    >
      <Link
        href={item.href}
        onFocus={() => hasChildren && setOpenMenu(true)}
        onBlur={(e) => {
          if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
            setOpenMenu(false);
          }
        }}
        aria-haspopup={hasChildren || undefined}
        aria-expanded={hasChildren ? openMenu : undefined}
        className={cn(
          "group relative inline-flex items-center gap-1 text-[0.92rem] transition-colors",
          overHero
            ? "text-paper/85 hover:text-paper"
            : "text-ink-2 hover:text-ink",
        )}
      >
        <span className="relative">
          {item.label}
          <span
            aria-hidden
            className="absolute -bottom-1 left-0 h-px w-0 bg-dawn transition-all duration-300 group-hover:w-full"
          />
        </span>
        {hasChildren && (
          <ChevronDown
            aria-hidden
            className={cn(
              "h-3.5 w-3.5 shrink-0 transition-transform duration-300",
              openMenu && "rotate-180",
            )}
            strokeWidth={1.75}
          />
        )}
      </Link>

      {hasChildren && (
        <div
          className={cn(
            "absolute left-1/2 top-full -translate-x-1/2 pt-3 transition-all duration-200",
            openMenu
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-1 pointer-events-none",
          )}
        >
          <ul className="min-w-[220px] rounded-2xl border border-rule/60 bg-paper p-2 shadow-[0_18px_50px_-24px_rgba(10,29,58,0.35)]">
            {item.children!.map((child) => (
              <DesktopSubItem
                key={child.href}
                item={child}
                onNavigate={() => setOpenMenu(false)}
              />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function DesktopSubItem({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate: () => void;
}) {
  const hasGrand = !!item.children?.length;

  return (
    <li className="group/sub relative">
      <Link
        href={item.href}
        onClick={onNavigate}
        className="flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-[0.92rem] text-ink-2 transition-colors group-hover/sub:bg-mist hover:text-ink"
      >
        <span>{item.label}</span>
        {hasGrand && (
          <ChevronRight
            aria-hidden
            className="h-3.5 w-3.5 shrink-0 text-ink-3"
            strokeWidth={1.75}
          />
        )}
      </Link>

      {hasGrand && (
        <div className="absolute left-full top-0 hidden pl-2 group-hover/sub:block group-focus-within/sub:block">
          <ul className="min-w-[200px] rounded-2xl border border-rule/60 bg-paper p-2 shadow-[0_18px_50px_-24px_rgba(10,29,58,0.35)]">
            {item.children!.map((grand) => (
              <li key={grand.href}>
                <Link
                  href={grand.href}
                  onClick={onNavigate}
                  className="block rounded-xl px-4 py-3 text-[0.92rem] text-ink-2 transition-colors hover:bg-mist hover:text-ink"
                >
                  {grand.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}
