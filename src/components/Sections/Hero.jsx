import { ArrowUpRight } from "lucide-react";
import { NextSeo } from "next-seo";
import { Link } from "react-scroll";
import Reveal from "../Reveal";
import TypewriterText from "../TypewriterText";

const metrics = [
  { value: "2+ yrs", label: "Shipping production products" },
  { value: "7", label: "Commercial projects delivered" },
  { value: "Fast", label: "UX-first implementation style" },
];

const capabilities = [
  "Complex dashboards and internal tools",
  "Smooth product landing pages and webviews",
  "Fullstack delivery with React, Next.js, Node.js",
];

const focus = [
  { label: "Focus", value: "Design-aware frontend systems" },
  { label: "Approach", value: "Clean code with motion that serves the product" },
];

export default function Hero() {
  const texts = [
    "ReactJS experiences",
    "NextJS interfaces",
    "TypeScript systems",
    "NodeJS backends",
    "animation-rich experiences",
  ];

  return (
    <>
      <NextSeo
        title="Portfolio | Nguyen Nang Khanh"
        description="Frontend-focused fullstack developer building polished product experiences."
      />
      <section id="hero" className="section flex min-h-screen items-center">
        <div className="container-x w-full py-32 md:py-40">
          <div className="max-w-4xl">
            <Reveal>
              <p className="eyebrow">Frontend-focused fullstack developer</p>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="display mt-6">
                Building digital products that feel premium, fast, and intentional.
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="copy mt-8 max-w-2xl text-lg md:text-xl">
                I am Nguyen Nang Khanh, a frontend-focused fullstack developer
                turning product requirements into{" "}
                <span className="font-medium text-foreground">
                  <TypewriterText text={texts} delay={70} infinite />
                </span>
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="experience"
                  smooth
                  duration={700}
                  offset={-80}
                  className="btn-primary cursor-pointer"
                >
                  View Experience
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="contact"
                  smooth
                  duration={700}
                  offset={-80}
                  className="btn-ghost cursor-pointer"
                >
                  Let&apos;s Talk
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.3}>
            <div className="mt-20 grid grid-cols-1 gap-8 border-t border-border pt-10 sm:grid-cols-3 sm:gap-6">
              {metrics.map((metric) => (
                <div key={metric.label} className="sm:pr-6">
                  <div className="font-display text-4xl text-foreground">
                    {metric.value}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="mt-20 grid gap-12 border-t border-border pt-10 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <div>
                <p className="eyebrow">What I build</p>
                <ul className="mt-8 space-y-5">
                  {capabilities.map((item, index) => (
                    <li
                      key={item}
                      className="flex items-start gap-5 border-b border-border pb-5 last:border-0"
                    >
                      <span className="font-mono text-[12px] text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[15px] leading-6 text-foreground md:text-[16px]">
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
    </>
  );
}
