import { Download } from "lucide-react";
import Magnetic from "../motion/Magnetic";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import TypewriterText from "../TypewriterText";

const highlights = [
  {
    title: "Product mindset",
    copy: "I do not only build screens. I care about task flow, clarity, and how features support business goals.",
  },
  {
    title: "Strong execution",
    copy: "From API integration to polished UI states, I focus on shipping reliable experiences without losing speed.",
  },
  {
    title: "Curious by default",
    copy: "Outside work, I stay sharp by exploring new tooling, AI workflows, films, games, and product trends.",
  },
];

const personalTags = [
  "React architecture",
  "Motion design",
  "API integration",
  "Design systems",
  "Problem solving",
  "Fast iteration",
];

const openFor = ["Frontend roles", "Fullstack products", "Freelance collaboration"];

const capabilities = [
  "Complex dashboards and internal tools",
  "Smooth product landing pages and webviews",
  "Fullstack delivery with React, Next.js, Node.js",
];

const focus = [
  { label: "Focus", value: "Design-aware frontend systems" },
  { label: "Approach", value: "Clean code with motion that serves the product" },
];

export default function About() {
  const typingTexts = [
    "I'm Nguyen Nang Khanh",
    "I build products with depth",
    "I care about the finish",
  ];

  const handleOpenCV = () => {
    window.open(
      "https://drive.google.com/file/d/1ZOeXDyDOKyJw2Kw9gvWx9p84l_qL5Vvb/view?usp=drive_link",
      "_blank"
    );
  };

  return (
    <section id="about" className="section">
      <div className="container-x py-24 md:py-32">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Building immersive web products with a frontend eye and a fullstack backbone."
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="text-2xl text-foreground sm:text-3xl">
                <TypewriterText text={typingTexts} delay={70} infinite />
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="copy mt-8 max-w-3xl">
                I am a JavaScript fullstack developer with strong frontend
                instincts. My work leans into responsive interfaces, fluid
                interactions, maintainable architecture, and translating rough
                ideas into something users can trust quickly. I enjoy balancing
                technical constraints with visual quality so products feel
                complete, not just functional.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8 flex flex-wrap gap-3">
                {personalTags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="space-y-6">
            <Reveal delay={0.1} className="panel p-6 md:p-8">
              <p className="eyebrow">Snapshot</p>
              <h3 className="mt-4 text-2xl text-foreground">
                Practical, collaborative, detail-driven
              </h3>

              <div className="mt-8 space-y-6">
                {highlights.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted" />
                    <div>
                      <h4 className="text-[15px] font-medium text-foreground">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {item.copy}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.18} className="panel p-6 md:p-8">
              <p className="eyebrow">Open for</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {openFor.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <Magnetic>
                <button onClick={handleOpenCV} className="btn-ghost cursor-pointer">
                  <Download className="h-4 w-4" />
                  Explore my CV
                </button>
              </Magnetic>
            </Reveal>
          </div>
        </div>

        <div className="mt-24 grid gap-12 border-t border-border pt-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div>
              <p className="eyebrow">What I build</p>
              <ul className="mt-8 space-y-5">
                {capabilities.map((item, index) => (
                  <li
                    key={item}
                    className="group flex items-start gap-5 border-b border-border pb-5 last:border-0"
                  >
                    <span className="font-mono text-[12px] text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[15px] leading-6 text-foreground transition-colors group-hover:text-muted-foreground md:text-[16px]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-8">
              {focus.map((item) => (
                <div key={item.label}>
                  <p className="eyebrow">{item.label}</p>
                  <p className="mt-3 text-[15px] leading-6 text-foreground">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
