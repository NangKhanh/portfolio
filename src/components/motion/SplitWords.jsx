import { useEffect, useRef } from "react";
import { gsap, EASE_OUT, prefersReducedMotion } from "../../lib/gsap";

/**
 * Splits a string into masked words and reveals them.
 * - Default: reveals once when scrolled into view (ScrollTrigger).
 * - With `play` provided: reveals on load once `play` becomes true.
 *
 * Accepts the string via `text` (or `children`), and keeps a visually-hidden
 * full-text copy for screen readers and SEO.
 */
export default function SplitWords({
  text,
  children,
  as: Tag = "span",
  className = "",
  play,
  delay = 0,
  stagger = 0.05,
  duration = 0.9,
  start = "top 85%",
}) {
  const ref = useRef(null);
  const str =
    typeof text === "string" ? text : typeof children === "string" ? children : "";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const inner = el.querySelectorAll("[data-split]");

    if (prefersReducedMotion()) {
      gsap.set(inner, { clearProps: "transform,opacity" });
      return;
    }

    if (play === undefined) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          inner,
          { yPercent: 120, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration,
            delay,
            stagger,
            ease: EASE_OUT,
            scrollTrigger: { trigger: el, start, once: true },
          }
        );
      }, el);
      return () => ctx.revert();
    }

    gsap.set(inner, { yPercent: 120, opacity: 0 });
    if (!play) return;

    const ctx = gsap.context(() => {
      gsap.to(inner, {
        yPercent: 0,
        opacity: 1,
        duration,
        delay,
        stagger,
        ease: EASE_OUT,
      });
    }, el);
    return () => ctx.revert();
  }, [play, delay, stagger, duration, start]);

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{str}</span>
      <span aria-hidden="true">
        {str.split(" ").map((word, i) => (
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
    </Tag>
  );
}
