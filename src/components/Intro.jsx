import { useEffect, useRef } from "react";
import { gsap, EASE_IN_OUT, EASE_OUT, prefersReducedMotion } from "../lib/gsap";

/**
 * Minimal intro loader: a counter + name reveal, then the overlay slides away.
 */
export default function Intro({ onComplete }) {
  const rootRef = useRef(null);
  const counterRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      onComplete();
      return;
    }

    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => onComplete(),
      });

      tl.to(counter, {
        value: 100,
        duration: 1.1,
        ease: "power2.inOut",
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = String(
              Math.round(counter.value)
            ).padStart(3, "0");
          }
        },
      });

      tl.fromTo(
        nameRef.current.querySelectorAll("[data-split]"),
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.07,
          ease: EASE_OUT,
        },
        "-=0.55"
      );

      tl.to(
        rootRef.current,
        { yPercent: -100, duration: 0.9, ease: EASE_IN_OUT },
        "+=0.25"
      );
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  const name = "Nguyen Nang Khanh";

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[80] flex flex-col justify-between bg-background px-6 py-6 md:px-10 md:py-8"
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
        <span>Portfolio ©2026</span>
        <span className="hidden sm:inline">Frontend Developer</span>
      </div>

      <h2
        ref={nameRef}
        className="break-words font-medium leading-[1.12] tracking-[-0.01em] text-foreground text-[clamp(2.2rem,8vw,6.5rem)]"
      >
        <span className="sr-only">{name}</span>
        <span aria-hidden="true">
          {name.split(" ").map((word, i) => (
            <span
              key={i}
              className="sw-mask inline-block overflow-hidden align-top"
              style={{
                paddingBottom: "0.14em",
                marginBottom: "-0.14em",
                marginRight: "0.28em",
              }}
            >
              <span data-split className="inline-block will-change-transform">
                {word}
              </span>
            </span>
          ))}
        </span>
      </h2>

      <div className="flex items-end justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
          Loading experience
        </span>
        <span
          ref={counterRef}
          className="font-mono text-3xl text-foreground tabular-nums md:text-4xl"
        >
          000
        </span>
      </div>
    </div>
  );
}
