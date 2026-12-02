import { motion } from "framer-motion";

export default function Footer() {
  const stack = ["React", "Next.js", "TypeScript", "Node.js"];

  return (
    <footer className="border-t border-border">
      <div className="container-x flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl text-foreground">Nguyen Nang Khanh</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
            Frontend-focused fullstack engineer building polished digital products.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            Stack
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {stack.map((item) => (
              <span
                key={item}
                className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-x flex flex-col gap-2 py-6 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Nguyen Nang Khanh</p>
          <p>Built with Next.js · Deployed on Vercel</p>
        </div>
      </div>
    </footer>
  );
}
