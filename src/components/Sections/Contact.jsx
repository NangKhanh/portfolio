import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Facebook,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { useState } from "react";
import Magnetic from "../motion/Magnetic";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

const contactItems = [
  {
    label: "Email",
    value: "nguyennangkhanh311202@gmail.com",
    href: "mailto:nguyennangkhanh311202@gmail.com",
    icon: <Mail className="h-4 w-4" />,
  },
  {
    label: "Phone / Zalo",
    value: "0964017363",
    href: "https://zalo.me/0964017363",
    icon: <Phone className="h-4 w-4" />,
  },
  {
    label: "GitHub",
    value: "github.com/NangKhanh",
    href: "https://github.com/NangKhanh",
    icon: <Github className="h-4 w-4" />,
  },
  {
    label: "LinkedIn",
    value: "Khánh Năng",
    href: "https://www.linkedin.com/in/khánh-năng-858458303/",
    icon: <Linkedin className="h-4 w-4" />,
  },
  {
    label: "Facebook",
    value: "facebook.com/nangkhanh311202",
    href: "https://www.facebook.com/nangkhanh311202/",
    icon: <Facebook className="h-4 w-4" />,
  },
];

const faqs = [
  {
    question: "What kind of work do you want to take on?",
    answer:
      "Frontend-heavy product work, polished landing pages, and fullstack features where the interface quality matters.",
  },
  {
    question: "Can you collaborate with an existing team?",
    answer:
      "Yes. I am comfortable joining ongoing projects, understanding current codebases, and improving them without disrupting delivery.",
  },
  {
    question: "What should clients expect from you?",
    answer:
      "Clear implementation, responsive communication, and attention to finish across both technical behavior and UI detail.",
  },
];

export default function Contact() {
  const [openFAQ, setOpenFAQ] = useState(0);

  return (
    <section id="contact" className="section">
      <div className="container-x py-24 md:py-32">
        <SectionHeading
          index="04"
          eyebrow="Get In Touch"
          title="Let's build something that feels sharp from the first interaction."
          copy="For product roles, freelance work, or collaborations, reach out with the scope and I can respond quickly. I am especially interested in products that need both strong implementation and better presentation."
        />

        <Reveal className="mt-14">
          <Magnetic strength={0.2}>
            <a
              href="mailto:nguyennangkhanh311202@gmail.com"
              className="group flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border pb-3 text-[clamp(1.15rem,4vw,2.6rem)] font-medium leading-tight text-foreground transition-colors hover:text-muted-foreground"
            >
              <span className="min-w-0 break-words">nguyennangkhanh311202@gmail.com</span>
              <ArrowUpRight className="h-6 w-6 shrink-0 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-foreground" />
            </a>
          </Magnetic>
        </Reveal>

        <div className="mt-16 grid gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div className="mt-6">
            {contactItems.map((item, index) => (
              <Reveal
                key={item.label}
                delay={index * 0.05}
                y={12}
                className="border-t border-border last:border-b"
              >
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="group grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 py-5 sm:grid-cols-[auto_7rem_1fr_auto]"
                >
                  <span className="text-muted transition-colors group-hover:text-foreground">
                    {item.icon}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    {item.label}
                  </span>
                  <span className="col-span-2 min-w-0 break-words text-[14px] text-foreground sm:col-span-1 md:text-[15px]">
                    {item.value}
                  </span>
                  <ArrowUpRight className="hidden h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground sm:block" />
                </a>
              </Reveal>
            ))}
          </div>

          <div className="space-y-6">
            <Reveal delay={0.1} className="panel p-6 md:p-8">
              <p className="eyebrow">Why work together</p>
              <h3 className="mt-4 text-2xl text-foreground">
                Professional output, not generic portfolio work
              </h3>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Response", value: "Fast and direct" },
                  { label: "Focus", value: "Frontend quality" },
                  { label: "Style", value: "Practical execution" },
                ].map((item) => (
                  <div key={item.label} className="border-t border-border pt-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                      {item.label}
                    </p>
                    <p className="mt-2 text-[15px] font-medium text-foreground">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.18} className="panel p-6 md:p-8">
              <p className="eyebrow">FAQs</p>
              <div className="mt-4">
                {faqs.map((faq, index) => (
                  <div key={faq.question} className="border-t border-border first:border-t-0">
                    <button
                      className="flex w-full items-center justify-between gap-4 py-4 text-left"
                      onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                      aria-expanded={openFAQ === index}
                    >
                      <span className="text-[14px] font-medium text-foreground md:text-[15px]">
                        {faq.question}
                      </span>
                      <span className="font-mono text-lg text-muted">
                        {openFAQ === index ? "−" : "+"}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {openFAQ === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-4 text-sm leading-6 text-muted-foreground">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
