import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

const button = cva(
  "group relative inline-flex items-center justify-center gap-2 font-medium transition-colors duration-300 focus-visible:outline-none whitespace-nowrap",
  {
    variants: {
      variant: {
        primary:
          "bg-ink text-paper hover:bg-sky-deep active:bg-sky-deep [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-0.5 hover:[&_svg]:-translate-y-0.5",
        secondary:
          "bg-transparent text-ink border border-ink/20 hover:border-ink/60",
        ghost:
          "bg-transparent text-ink hover:text-sky-deep [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-0.5 hover:[&_svg]:-translate-y-0.5",
        onInk:
          "bg-paper text-ink hover:bg-sky-soft [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-0.5 hover:[&_svg]:-translate-y-0.5",
        secondaryLight:
          "bg-transparent text-paper border border-paper/40 hover:border-paper hover:bg-paper/10",
      },
      size: {
        md: "h-12 px-6 text-[0.95rem] rounded-full",
        lg: "h-14 px-7 text-[1rem] rounded-full",
        sm: "h-10 px-4 text-sm rounded-full",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonStyleProps = VariantProps<typeof button> & {
  className?: string;
  children: ReactNode;
  showArrow?: boolean;
};

type LinkProps = ButtonStyleProps & { href: string } & Omit<
    ComponentPropsWithoutRef<typeof Link>,
    "href" | "children" | "className"
  >;

type NativeButtonProps = ButtonStyleProps & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<"button">,
    "children" | "className"
  >;

export function Button(props: LinkProps | NativeButtonProps) {
  const { variant, size, className, children, showArrow } = props;
  const classes = cn(button({ variant, size }), className);
  const inner = (
    <>
      <span>{children}</span>
      {showArrow ? (
        <ArrowUpRight aria-hidden className="h-4 w-4 shrink-0" strokeWidth={1.75} />
      ) : null}
    </>
  );

  if ("href" in props && props.href) {
    const { href, variant: _v, size: _s, className: _c, children: _ch, showArrow: _a, ...rest } = props;
    void _v; void _s; void _c; void _ch; void _a;
    return (
      <Link href={href} className={classes} {...rest}>
        {inner}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, showArrow: _a, href: _h, ...rest } =
    props as NativeButtonProps & { href?: undefined };
  void _v; void _s; void _c; void _ch; void _a; void _h;
  return (
    <button className={classes} {...rest}>
      {inner}
    </button>
  );
}
