"use client";

import BlurFade from "@/components/magicui/blur-fade";
import LogoLoop, { type LogoItem } from "@/components/LogoLoop";

const BLUR_FADE_DELAY = 0.04;

const partnerLogos: LogoItem[] = [
  {
    src: "/partners/lansdowne.webp",
    alt: "Lansdowne Leather",
    title: "Lansdowne Leather",
    href: "https://lansdowneleather.com/",
  },
  {
    src: "/partners/chakladekho.svg",
    alt: "ChaklaDekho",
    title: "ChaklaDekho",
    href: "https://www.chakladekho.com/",
  },
  {
    src: "/partners/chairdekho.svg",
    alt: "ChairDekho",
    title: "ChairDekho",
    href: "https://chairdekho.in/",
  },
  {
    src: "/partners/billing-software.svg",
    alt: "Billing Software Dekho",
    title: "Billing Software",
    href: "https://www.billingsoftwaredekho.in/",
  },
  {
    src: "/partners/divya-dry-fruits.svg",
    alt: "Divya Dry Fruits",
    title: "Divya Dry Fruits",
    href: "https://divyadryfruits.com/",
  },
];

export function PartnersSection() {
  return (
    <section id="partners" className="w-full py-12">
      <BlurFade delay={BLUR_FADE_DELAY * 9} inView>
        <div className="mb-8 space-y-2 text-center">
          <div className="inline-block rounded-lg bg-foreground px-3 py-1 text-sm text-background">
            Collaborations
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Our Partners
          </h2>
          <p className="mx-auto max-w-[540px] text-sm text-muted-foreground sm:text-base">
            Brands and businesses we&apos;ve helped go digital.
          </p>
        </div>
      </BlurFade>
      <BlurFade delay={BLUR_FADE_DELAY * 9 + 0.08} inView>
        <div className="relative h-28 w-full overflow-hidden sm:h-32">
          <LogoLoop
            logos={partnerLogos}
            speed={80}
            direction="left"
            logoHeight={44}
            gap={56}
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutColor="hsl(var(--background))"
            labels="hover"
            ariaLabel="Our partners"
            className="h-full"
          />
        </div>
      </BlurFade>
    </section>
  );
}