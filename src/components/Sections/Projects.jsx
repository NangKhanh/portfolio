import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

const experiences = [
  {
    year: "09/2023 — 01/2024",
    position: "Intern JavaScript Developer",
    company: "Keysoft Technology",
    description:
      "Learned team workflows, supported development tasks, and built a stronger engineering foundation in commercial projects.",
  },
  {
    year: "01/2024 — 04/2025",
    position: "Fullstack Developer",
    company: "Ecocheck Tenant · BeevR Technologies",
    description:
      "Built software for carbon emissions evaluation and reporting, helping businesses measure and improve environmental impact.",
  },
  {
    year: "03/2024 — 01/2025",
    position: "Fullstack Developer",
    company: "Ecocheck Landing Page · BeevR Technologies",
    description:
      "Delivered landing experiences focused on SEO, lead capture, and certification support through greenhouse gas training flows.",
  },
  {
    year: "05/2024 — 06/2024",
    position: "Front-End Developer",
    company: "BeevR Website · BeevR Technologies",
    description:
      "Built a company introduction website with a stronger focus on brand presentation and UX clarity.",
  },
  {
    year: "09/2024 — 04/2025",
    position: "Back-End Developer",
    company: "Subscription Service · BeevR Technologies",
    description:
      "Built shared subscription and resource-management logic used across multiple internal and client-facing products.",
  },
  {
    year: "05/2025 — 12/2025",
    position: "Front-End Developer",
    company: "Synaptic · Sotatek / US Client",
    description:
      "Implemented UI features for a medical scheduling platform so doctors and patients could manage appointments effectively.",
  },
  {
    year: "09/2025 — 12/2025",
    position: "Front-End Developer",
    company: "SotaVision · Sotatek",
    description:
      "Contributed to AI and computer-vision product UI for defect detection workflows and real-time quality feedback.",
  },
  {
    year: "09/2025 — Present",
    position: "Front-End Developer",
    company: "Sentbe — Toss · Sotatek / South Korea Client",
    description:
      "Develop and maintain the webview experience for a cross-border remittance product used in Korea.",
  },
  {
    year: "04/2026 — Present",
    position: "Front-End Developer",
    company: "Sentbe — Back Office · Sotatek / South Korea Client",
    description:
      "Develop and maintain the back office experience for a cross-border remittance product used in Korea.",
  },
];

export default function WorkExperience() {
  const listRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    const line = lineRef.current;
    if (!list || !line || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: list,
            start: "top 75%",
            end: "bottom 85%",
            scrub: true,
          },
        }
      );
    }, list);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="section">
      <div className="container-x py-24 md:py-32">
        <SectionHeading
          index="03"
          eyebrow="Experience Timeline"
          title="A progression shaped by real product delivery."
          copy="My experience spans internal tools, SEO-focused pages, product webviews, and systems that needed both speed and maintainability. The common pattern is shipping usable software, not just demos."
        />

        <div ref={listRef} className="relative mt-16">
          <div className="absolute left-0 top-0 hidden h-full w-px bg-border md:block">
            <div ref={lineRef} className="h-full w-px origin-top bg-foreground" />
          </div>

          <div className="md:pl-10">
            {experiences.map((exp, index) => (
              <Reveal
                key={`${exp.company}-${exp.year}`}
                delay={Math.min(index * 0.03, 0.12)}
                y={16}
                className="group grid gap-2 border-t border-border py-8 first:border-t-0 sm:grid-cols-[210px_1fr] sm:gap-8"
              >
                <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted transition-colors group-hover:text-foreground">
                  {exp.year}
                </p>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-[17px] font-medium text-foreground transition-transform duration-300 group-hover:translate-x-1">
                      {exp.position}
                    </h3>
                    <p className="mt-1 text-[14px] text-muted-foreground">
                      {exp.company}
                    </p>
                    <p className="mt-3 max-w-2xl text-[14px] leading-6 text-muted-foreground">
                      {exp.description}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground group-hover:opacity-100" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
