"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";

import SmilingFace from "../smiling-face/SmilingFace";
import { useRevealGroup } from "../reveal/RevealGroup";

/**
 * Rolls along the highlighted word of its heading and draws the marker behind
 * it, then comes to a stop next to the word and starts blinking. The heading
 * needs data-marker="rolled", see reveal.css.
 */
const RollingSmiley = () => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = Boolean(useRevealGroup()?.seen);
  const reduceMotion = useReducedMotion();
  const [hasArrived, setHasArrived] = useState(false);

  // Distance to the resting place, and the turn a ball makes over it
  const x = useMotionValue(0);
  const size = useRef(1);
  const spin = useMotionValue(0);
  const rotate = useTransform(
    [x, spin],
    ([left, extra]: number[]) =>
      (left / (Math.PI * size.current)) * 360 + extra,
  );
  const scale = useMotionValue(0);

  useEffect(() => {
    const heading = ref.current?.closest("h2");
    const word = heading?.querySelector<HTMLElement>(".highlight");
    if (!isInView || !ref.current || !heading || !word) return;

    const setMarker = (part: number) =>
      heading.style.setProperty("--marker", String(part));

    if (reduceMotion) {
      setMarker(1);
      scale.set(1);
      setHasArrived(true);
      return;
    }

    const wordBox = word.getBoundingClientRect();
    const restBox = ref.current.getBoundingClientRect();
    size.current = restBox.width;
    const restCenter = restBox.left + restBox.width / 2 - wordBox.left;

    // The marker follows the middle of the ball and never shrinks back
    let drawn = 0;
    const draw = (left: number) => {
      drawn = Math.max(drawn, Math.min((restCenter + left) / wordBox.width, 1));
      setMarker(drawn);
    };

    // jump, not set: set would count as speed and fling the ball away
    x.jump(-restCenter);
    const delay = 0.5;
    const pop = animate(scale, 1, { delay, duration: 0.3, ease: "backOut" });
    const roll = animate(x, 0, {
      delay: delay + 0.15,
      // Slows down evenly, like a ball on the ground, and then stands still. A
      // spring would creep or tremble over the last pixel.
      duration: 1.3,
      ease: [0.3, 0.1, 0.6, 1],
      onUpdate: draw,
      onComplete: () => setHasArrived(true),
    });

    return () => {
      pop.stop();
      roll.stop();
    };
  }, [isInView, reduceMotion, scale, x]);

  // One more turn on hover or tap
  const turn = () => {
    if (reduceMotion || !hasArrived || spin.isAnimating()) return;
    spin.set(0);
    animate(spin, 360, { type: "spring", stiffness: 45, damping: 9 });
  };

  return (
    <span ref={ref} aria-hidden="true" className="block h-full w-full">
      <motion.span
        className="rolling-smiley block aspect-square w-full"
        style={{ x, rotate, scale }}
        onPointerEnter={turn}
        onClick={turn}
      >
        <SmilingFace isBlinking={hasArrived} />
      </motion.span>
    </span>
  );
};

export default RollingSmiley;
