import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  variant = "dark",
  className,
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const src = variant === "light" ? "/logo-light.png" : "/logo.png";
  return (
    <Link
      href="/"
      aria-label="AusCare Psychology — home"
      className={cn("inline-flex items-center", className)}
    >
      <Image
        src={src}
        alt="AusCare Psychology"
        width={640}
        height={160}
        priority
        className="h-9 w-auto md:h-10"
      />
    </Link>
  );
}
