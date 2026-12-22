"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { trackCtaClick } from "@/lib/tracking";
import { cn } from "@/lib/utils";
import type { VariantProps } from "class-variance-authority";

interface TrackedCtaProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "onClick">,
    VariantProps<typeof buttonVariants> {
  /** Label sent with the australia_landing_cta_click dataLayer event. */
  ctaLabel: string;
  children: ReactNode;
}

/** In-page anchor styled as a button; reports CTA clicks to GTM via dataLayer. */
export function TrackedCta({
  ctaLabel,
  variant,
  size,
  className,
  children,
  ...props
}: TrackedCtaProps) {
  return (
    <a
      {...props}
      className={cn(buttonVariants({ variant, size }), className)}
      onClick={() => trackCtaClick(ctaLabel)}
    >
      {children}
    </a>
  );
}
