"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  Code2,
  LifeBuoy,
  Palette,
  Search,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useRef, useState } from "react";

const BLUR_FADE_DELAY = 0.04;

const steps: { title: string; description: string; Icon: LucideIcon }[] = [
  {
    title: "Discovery & Requirements",
    description:
      "We dive into your goals, users and must-haves to define what success looks like.",
    Icon: Search,
  },
  {
    title: "Planning & Tech Stack",
    description:
      "A clear roadmap, milestones and the right stack chosen for speed and scale.",
    Icon: Workflow,
  },
  {
    title: "Features & UI Design",
    description:
      "We shape the feature set and craft clean, intuitive interfaces users love.",
    Icon: Palette,
  },
  {
    title: "Build, Test & Deliver",
    description:
      "Iterative development, thorough testing and a smooth, on-time launch.",
    Icon: Code2,
  },
  {
    title: "Ongoing Support",
    description:
      "We stay on after launch with fixes, updates and improvements as you grow.",
    Icon: LifeBuoy,
  },
];

export function ProcessSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const slideWidth = (track: HTMLDivElement) =>
    track.clientWidth + parseFloat(getComputedStyle(track).columnGap || "0");

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    setActive(Math.round(track.scrollLeft / slideWidth(track)));
  };

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * slideWidth(track), behavior: "smooth" });
  };

  return (
    <section id="process" className="w-full min-w-0 overflow-hidden lg:overflow-visible">
      <div className="flex min-h-0 min-w-0 flex-col gap-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 5} inView>
          <h2 className="text-xl font-bold">How We Work</h2>
          <p className="mt-1 font-sans text-sm text-muted-foreground">
            A simple, transparent process from first call to launch and beyond.
          </p>
        </BlurFade>
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="-my-2 flex w-full min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain py-2 [scrollbar-width:none] lg:grid lg:grid-cols-5 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {steps.map(({ title, description, Icon }, id) => (
            <BlurFade
              key={title}
              delay={BLUR_FADE_DELAY * 6 + id * 0.05}
              inView
              className="w-full shrink-0 snap-center lg:w-auto"
            >
              <Card className="group flex h-full flex-col gap-3 border p-4 transition-all duration-300 ease-out lg:hover:-translate-y-1 lg:hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="grid size-9 place-items-center rounded-lg border border-border bg-foreground/5 transition-colors duration-300 lg:group-hover:bg-foreground lg:group-hover:text-background">
                    <Icon className="size-4" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(id + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-sm font-semibold leading-snug">{title}</h3>
                <p className="text-pretty font-sans text-xs text-muted-foreground">
                  {description}
                </p>
              </Card>
            </BlurFade>
          ))}
        </div>
        <div className="flex justify-center gap-1.5 lg:hidden">
          {steps.map((step, index) => (
            <button
              key={step.title}
              type="button"
              aria-label={`Go to step ${index + 1}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => goTo(index)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                index === active
                  ? "w-5 bg-foreground"
                  : "w-1.5 bg-foreground/20 hover:bg-foreground/40"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
