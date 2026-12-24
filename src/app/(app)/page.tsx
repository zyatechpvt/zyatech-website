import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { Badge } from "@/components/ui/badge";
import { CinematicSection } from "@/components/cinematic-section";
import { HeroTagline } from "@/components/hero-tagline";
import { PartnersSection } from "@/components/partners-section";
import { TeamSection } from "@/components/team-section";
import { ProcessSection } from "@/components/process-section";
import { getAuthorData, getProjects } from "@/lib/data";
import { PortableText } from "@portabletext/react";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export const dynamic = "force-static";
export const revalidate = 604800; // 1 week

export default async function Page() {
  const [author, projects] = await Promise.all([
    getAuthorData(),
    getProjects(),
  ]);

  if (!author) return null;

  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10">
      <section
        id="hero"
        className="w-full pt-10 pb-12 sm:pt-14 sm:pb-16 md:pt-20 md:pb-20"
      >
        <div className="flex w-full flex-col space-y-1.5 text-left">
          <BlurFadeText
            delay={BLUR_FADE_DELAY}
            className="text-4xl font-bold tracking-tighter sm:text-6xl md:text-7xl xl:text-8xl/none"
            yOffset={8}
            text={author.name ?? ""}
          />
          <BlurFade delay={BLUR_FADE_DELAY}>
            <HeroTagline />
          </BlurFade>
        </div>
      </section>
      <div className="section-stack">
        <section id="about">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans text-sm text-muted-foreground dark:prose-invert">
              <PortableText value={author.summary ?? []} />
            </div>
          </BlurFade>
        </section>
        <section id="skills">
          <div className="flex min-h-0 flex-col gap-y-3">
            <BlurFade delay={BLUR_FADE_DELAY * 5}>
              <h2 className="text-xl font-bold">Skills</h2>
            </BlurFade>
            <div className="flex flex-wrap gap-1">
              {author.skills?.map((skill, id) => (
                <BlurFade key={skill} delay={BLUR_FADE_DELAY * 6 + id * 0.05}>
                  <Badge key={skill}>{skill}</Badge>
                </BlurFade>
              ))}
            </div>
          </div>
        </section>
        <ProcessSection />
      </div>
      <CinematicSection />
      <section id="projects">
        <div className="space-y-12 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                  My Projects
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Check out my latest work
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We&apos;ve worked on a variety of projects, from simple
                  websites to complex web applications. Here are a few of my
                  favorites.
                </p>
              </div>
            </div>
          </BlurFade>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2 max-w-5xl mx-auto w-full">
            {projects.map((project, id) => (
              <BlurFade
                key={project._id}
                delay={BLUR_FADE_DELAY * 8 + id * 0.05}
              >
                <ProjectCard
                  key={project._id}
                  title={project.title ?? ""}
                  description={project.description ?? []}
                  tags={project.technologies ?? []}
                  image={project.image?.asset?.url ?? ""}
                  video={project.video ?? ""}
                  links={project.links ?? []}
                  href={project.links?.[0]?.url ?? ""}
                />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <PartnersSection />
      <TeamSection />
      <section id="contact">
        <div className="grid items-center justify-center gap-4 px-4 text-center md:px-6 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <div className="space-y-3">
              <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                Contact
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Get in Touch
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Want to chat? Feel free to{" "}
                <Link
                  href={`mailto:${author.social?.email ?? ""}`}
                  className="text-blue-500 hover:underline"
                >
                  send us an email
                </Link>{" "}
                or{" "}
                <Link
                  href="https://wa.me/919129362763"
                  className="text-blue-500 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  drop a message on WhatsApp
                </Link>
                . We&apos;ll respond whenever we can.
              </p>
            </div>
          </BlurFade>
        </div>
      </section>
    </main>
  );
}
