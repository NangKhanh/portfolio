import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

/**
 * Minimal, consistent scroll-reveal wrapper.
 * Fades + translates content into view once, using a single premium easing.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  x = 0,
  className,
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
