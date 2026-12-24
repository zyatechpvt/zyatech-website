"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { Card } from "@/components/ui/card";
import Image from "next/image";

const BLUR_FADE_DELAY = 0.04;

const teamMembers = [
  { name: "Aiman Khan", role: "Ecommerce Associate" },
  { name: "Vikram Bishnoi", role: "Business Analyst" },
  { name: "Hasnain Khan", role: "Business Operations" },
  { name: "Ashok Gaikwad", role: "Data Analyst" },
  { name: "Nadim Patel", role: "Web Developer" },
] as const;

export function TeamSection() {
  return (
    <section id="team" className="w-full py-12">
      <BlurFade delay={BLUR_FADE_DELAY * 9.5} inView>
        <div className="mb-8 space-y-2 text-center">
          <div className="inline-block rounded-lg bg-foreground px-3 py-1 text-sm text-background">
            Team
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            The people behind Zyatech
          </h2>
          <p className="mx-auto max-w-[540px] text-sm text-muted-foreground sm:text-base">
            A small team focused on shipping reliable digital products for our
            partners.
          </p>
        </div>
      </BlurFade>

      <BlurFade delay={BLUR_FADE_DELAY * 9.6} inView>
        <Card className="mb-6 overflow-hidden border">
          <div className="flex flex-col md:flex-row md:min-h-[280px]">
            <div className="relative aspect-square w-full shrink-0 bg-muted md:w-[min(42%,280px)] lg:w-[min(40%,300px)]">
              <Image
                src="/team/founder.png"
                alt="Firoz Khan"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 40vw"
                priority
              />
            </div>
            <div className="flex flex-col justify-center gap-3 p-6 sm:p-8 md:p-10">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Founder
              </p>
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Firoz Khan
              </h3>
              <p className="text-base text-muted-foreground sm:text-lg">
                Founder / Software Developer
              </p>
              <p className="max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                Firoz started Zyatech to bring dependable software to everyday
                businesses, from a food-delivery app in a tier 2 city to
                websites, apps, and backend tools for brands going online. He
                still leads product and engineering, turning client goals into
                systems teams can run with confidence.
              </p>
            </div>
          </div>
        </Card>
      </BlurFade>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {teamMembers.map((member, id) => (
          <BlurFade
            key={member.name}
            delay={BLUR_FADE_DELAY * 9.7 + id * 0.05}
            inView
          >
            <Card className="overflow-hidden border">
              <div className="relative aspect-square w-full bg-muted">
                <Image
                  src="/team/employees.png"
                  alt={member.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
              </div>
              <div className="space-y-0.5 p-3">
                <h4 className="text-sm font-semibold leading-snug">
                  {member.name}
                </h4>
                <p className="text-pretty text-xs text-muted-foreground">
                  {member.role}
                </p>
              </div>
            </Card>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}