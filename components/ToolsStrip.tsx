"use client";

import { Sparkle } from "./shared";

const TOOLS = [
  "Figma",
  "Adobe XD",
  "Illustrator",
  "Prototypage",
  "Design System",
  "Wireframing",
];

function Row() {
  return (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {TOOLS.map((tool) => (
        <div key={tool} className="flex items-center gap-10">
          <span className="font-display text-lg font-medium tracking-tight text-muted whitespace-nowrap sm:text-xl">
            {tool}
          </span>
          <Sparkle className="h-3.5 w-3.5 shrink-0 text-ink/30" />
        </div>
      ))}
    </div>
  );
}

export default function ToolsStrip() {
  return (
    <section className="border-y border-line bg-paper py-7">
      <div className="marquee-mask mx-auto flex max-w-[100vw] overflow-hidden">
        <div className="animate-marquee flex">
          <Row />
          <Row />
        </div>
      </div>
    </section>
  );
}
