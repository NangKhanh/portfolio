import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { NextSeo } from "next-seo";
import { Link } from "react-scroll";
import { useUi } from "../../lib/ui-context";
import Magnetic from "../motion/Magnetic";
import Parallax from "../motion/Parallax";
import SplitWords from "../motion/SplitWords";
import TypewriterText from "../TypewriterText";

const EASE = [0.22, 1, 0.36, 1];

const metrics = [
  { value: "2+ yrs", label: "Shipping production products" },
  { value: "7", label: "Commercial projects delivered" },
  { value: "Fast", label: "UX-first implementation style" },
];

function Fade({ children, delay = 0, className = "", introDone }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const { introDone } = useUi();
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
      <section
        id="hero"
        className="section flex min-h-screen flex-col justify-between overflow-hidden"
      >
        <Parallax
          amount={50}
          className="pointer-events-none absolute -right-10 top-20 hidden select-none opacity-[0.12] lg:block"
        >
          <span className="font-mono text-[clamp(10rem,24vw,22rem)] font-medium leading-none text-foreground">
            00
          </span>
        </Parallax>

        <div className="container-x w-full pt-32 md:pt-40">
          <Fade introDone={introDone} delay={0.05}>
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              <span>Portfolio ©2026</span>
              <span className="hidden sm:inline">Frontend-focused fullstack developer</span>
              <span>Based in Vietnam</span>
            </div>
          </Fade>

          <h1 className="mt-10 max-w-5xl break-words text-[clamp(2.2rem,7.5vw,6.25rem)] font-medium leading-[1.12] tracking-[-0.01em] text-foreground">
            <SplitWords
              text="Building digital products that feel premium, fast, and intentional."
              play={introDone}
              stagger={0.04}
            />
          </h1>

          <Fade introDone={introDone} delay={0.35} className="mt-8 max-w-2xl">
            <p className="text-[15px] leading-[1.75] text-muted-foreground md:text-lg">
              I am Nguyen Nang Khanh, a frontend-focused fullstack developer
              turning product requirements into{" "}
              <span className="font-medium text-foreground">
                <TypewriterText text={texts} delay={70} infinite />
              </span>
            </p>
          </Fade>

          <Fade introDone={introDone} delay={0.45} className="mt-10">
            <div className="flex flex-col gap-4 sm:flex-row">
              <Magnetic>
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
              </Magnetic>
              <Magnetic>
                <Link
                  to="contact"
                  smooth
                  duration={700}
                  offset={-80}
                  className="btn-ghost cursor-pointer"
                >
                  Let&apos;s Talk
                </Link>
              </Magnetic>
            </div>
          </Fade>
        </div>

        <div className="mt-20 border-t border-border">
          <div className="container-x grid grid-cols-1 gap-8 py-10 sm:grid-cols-3">
            {metrics.map((metric, i) => (
              <Fade key={metric.label} introDone={introDone} delay={0.5 + i * 0.08} className="sm:pr-6">
                <div className="text-4xl text-foreground">{metric.value}</div>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {metric.label}
                </p>
              </Fade>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
