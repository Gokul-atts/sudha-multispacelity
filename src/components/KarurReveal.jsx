"use client";

import { motion, useReducedMotion } from "framer-motion";

const resting = { opacity: 1, y: 0 };
const entering = { opacity: 0.72, y: 18 };
const viewport = { once: true, amount: "some" };

export default function KarurReveal({ as = "div", onMount = false, delay = 0, children, ...props }) {
  const reduceMotion = useReducedMotion();
  const Element = motion[as];

  return (
    <Element
      initial={reduceMotion ? false : entering}
      animate={reduceMotion || onMount ? resting : undefined}
      whileInView={reduceMotion || onMount ? undefined : resting}
      viewport={viewport}
      transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : delay, ease: "easeOut" }}
      {...props}
    >
      {children}
    </Element>
  );
}
