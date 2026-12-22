"use client";

import TextType from "@/components/TextType";

const TAGLINES = [
  "Helping businesses go digital.",
  "Technology built to scale.",
  "Digital solutions that grow with you.",
];

export function HeroTagline() {
  return (
    <TextType
      text={TAGLINES}
      as="p"
      className="max-w-[600px] min-h-[1.5em] text-pretty text-left text-muted-foreground md:text-xl"
      typingSpeed={75}
      pauseDuration={1500}
      deletingSpeed={50}
      deleteMode="backspace"
      typeEffect="fade"
      mistakes={0.2}
      cursorStyle="bar"
      cursorGlide
      showCursor
    />
  );
}