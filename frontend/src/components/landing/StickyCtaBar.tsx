"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { TrackedCta } from "./TrackedCta";

/**
 * Mobile-only sticky CTA. Appears after the hero, and stays out of the way
 * when the quote form is on screen or the page bottom is reached.
 * The site-wide WhatsApp float sits at bottom-20, above this bar.
 */
export function StickyCtaBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const formSection = document.getElementById("get-quote");
    let formVisible = false;
    let pastHero = false;
    let nearBottom = false;

    const update = () => setVisible(pastHero && !formVisible && !nearBottom);

    const onScroll = () => {
      pastHero = window.scrollY > 640;
      nearBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 120;
      update();
    };

    const observer = formSection
      ? new IntersectionObserver(
          (entries) => {
            formVisible = entries[0]?.isIntersecting ?? false;
            update();
          },
          { rootMargin: "-80px 0px" }
        )
      : null;
    if (formSection && observer) observer.observe(formSection);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden">
      <div className="border-t border-border bg-background/85 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_-12px_hsl(0_0%_0%/0.35)] backdrop-blur">
        <TrackedCta
          href="#get-quote"
          ctaLabel="Sticky mobile CTA"
          size="lg"
          className="h-12 w-full text-base"
        >
          Get My Website Quote — US$500
          <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
        </TrackedCta>
      </div>
    </div>
  );
}
