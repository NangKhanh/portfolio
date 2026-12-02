const items = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "NestJS",
  "Express",
  "Tailwind CSS",
  "Framer Motion",
  "GSAP",
];

export default function Marquee() {
  const row = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-border">
      <div className="marquee flex w-max">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {row.map((item, i) => (
              <span
                key={i}
                className="flex items-center font-mono text-[13px] uppercase tracking-[0.18em] text-muted-foreground"
              >
                <span className="px-6">{item}</span>
                <span className="text-muted">/</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
