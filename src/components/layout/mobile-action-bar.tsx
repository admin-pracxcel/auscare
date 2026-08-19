"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, CalendarClock } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MobileActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "md:hidden fixed inset-x-3 bottom-3 z-40 grid grid-cols-2 gap-2 transition-all duration-500",
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none",
      )}
    >
      <a
        href={site.phoneHref}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ink/15 bg-paper/95 backdrop-blur text-ink text-sm font-medium shadow-[0_4px_16px_rgba(10,29,58,0.08)]"
      >
        <Phone className="h-4 w-4" strokeWidth={1.75} />
        <span>Call</span>
      </a>
      <Link
        href={site.bookingUrl}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink text-paper text-sm font-medium shadow-[0_4px_18px_rgba(10,29,58,0.28)]"
      >
        <CalendarClock className="h-4 w-4" strokeWidth={1.75} />
        <span>Book</span>
      </Link>
    </div>
  );
}
