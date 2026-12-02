import { Code2, Layers3, Rocket } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

const skillGroups = [
  {
    title: "Frontend",
    description:
      "High-fidelity pages, app flows, dashboard UI, responsive states, and scalable component structure.",
    icon: <Layers3 className="h-4 w-4" />,
  },
  {
    title: "Backend",
    description:
      "REST APIs, business flows, database design, and integration work that supports reliable product delivery.",
    icon: <Code2 className="h-4 w-4" />,
  },
  {
    title: "Delivery",
    description:
      "Iterative shipping, collaboration with teams, and practical decisions that keep scope moving.",
    icon: <Rocket className="h-4 w-4" />,
  },
];

const tools = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "NestJS",
  "Docker",
  "Git",
  "GitHub",
  "MySQL",
  "MongoDB",
  "PostgreSQL",
  "Tailwind CSS",
  "Vercel",
  "Jira",
  "Figma",
];

const workflow = [
  "Define component structure and interaction states.",
  "Implement responsive UI with accessible behavior.",
  "Connect APIs, handle edge cases, refine loading states.",
  "Add motion where it improves comprehension and feel.",
];

const measuredSkills = [
  { name: "ReactJS", level: 95 },
  { name: "JavaScript", level: 90 },
  { name: "NextJS", level: 88 },
  { name: "TypeScript", level: 82 },
  { name: "NodeJS", level: 80 },
  { name: "ExpressJS", level: 74 },
  { name: "NestJS", level: 72 },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x py-24 md:py-32">
        <SectionHeading
          index="02"
          eyebrow="Technical Range"
          title="A practical stack shaped around modern product work."
          copy="I am strongest when product quality depends on both engineering fundamentals and visual refinement. The focus is not only which tools I know, but how I use them to ship clean experiences faster."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.1} className="group panel p-6">
              <div className="flex items-center gap-3 text-muted">
                {group.icon}
                <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                  {group.title}
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-muted-foreground transition-colors group-hover:text-foreground">
                {group.description}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow">How I usually work</p>
              <ol className="mt-8">
                {workflow.map((step, index) => (
                  <li
                    key={step}
                    className="group flex items-start gap-5 border-b border-border py-4 first:border-t"
                  >
                    <span className="font-mono text-[12px] text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[15px] leading-6 text-foreground transition-colors group-hover:text-muted-foreground">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-t border-border pt-6 text-sm leading-6 text-muted-foreground">
                Result: product-ready UI that looks finished, not rushed.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="eyebrow mt-14">Tools I reach for often</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {tools.map((tool) => (
                  <span key={tool} className="chip">
                    {tool}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal className="panel p-6 md:p-8">
              <p className="eyebrow">Core strengths</p>
              <div className="mt-8 space-y-7">
                {measuredSkills.map((skill, index) => (
                  <Reveal key={skill.name} delay={index * 0.06} y={12}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[14px] font-medium text-foreground">
                        {skill.name}
                      </span>
                      <span className="font-mono text-[12px] text-muted">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-px w-full bg-border">
                      <div
                        className="h-px bg-foreground"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
