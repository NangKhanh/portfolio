import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { isTouch, prefersReducedMotion } from "../lib/gsap";

/**
 * Custom cursor rendered as three independent layers:
 *  1. An inverted "lens" annulus (mix-blend-difference), restricted to the
 *     region between the outer border and the center dot.
 *  2. A fixed-color outer border — never inverted.
 *  3. A fixed-color center dot — never inverted.
 *
 * Only the ring-shaped area between the border and the dot inverts the
 * content underneath it.
 */
export default function Cursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const dotX = useSpring(x, { stiffness: 900, damping: 55, mass: 0.4 });
  const dotY = useSpring(y, { stiffness: 900, damping: 55, mass: 0.4 });
  const ringX = useSpring(x, { stiffness: 300, damping: 30, mass: 0.7 });
  const ringY = useSpring(y, { stiffness: 300, damping: 30, mass: 0.7 });

  useEffect(() => {
    if (isTouch() || prefersReducedMotion()) return;

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e) => {
      setHovering(!!e.target.closest("a, button, [data-cursor]"));
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    const leave = () => setVisible(false);

    document.documentElement.classList.add("cursor-none");
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);

    return () => {
      document.documentElement.classList.remove("cursor-none");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  if (!visible) return null;

  const ringStyle = {
    x: ringX,
    y: ringY,
    width: 40,
    height: 40,
    marginLeft: -20,
    marginTop: -20,
  };

  const ringMotion = {
    animate: { scale: hovering ? 1.5 : 1, opacity: pressed ? 0.5 : 1 },
    transition: { type: "spring", stiffness: 260, damping: 22 },
  };

  return (
    <>
      {/* Inverted lens — only the annulus between border and dot inverts */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
        style={{
          ...ringStyle,
          mixBlendMode: "difference",
          background:
            "radial-gradient(circle, rgba(255,255,255,0) 0 4px, #fff 5px 18px, rgba(255,255,255,0) 19px 100%)",
        }}
        {...ringMotion}
      />

      {/* Outer border — fixed color, never inverted */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden rounded-full border border-white md:block"
        style={ringStyle}
        {...ringMotion}
      />

      {/* Center dot — fixed color, never inverted */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden rounded-full bg-white md:block"
        style={{ x: dotX, y: dotY, width: 8, height: 8, marginLeft: -4, marginTop: -4 }}
      />
    </>
  );
}
