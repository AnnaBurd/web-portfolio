"use client";

import { useMediaQuery } from "@/app/hooks/useMediaQuery";
import {
  cubicBezier,
  motion,
  useAnimation,
  useInView,
  type UseInViewOptions,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  options?: {
    verticalCenter?: boolean;
    revealHighlight?: boolean;
    animationDelay?: number;
    animationRootMargin?: UseInViewOptions["margin"];
  };
};

const defaultOptions = {
  verticalCenter: false,
  revealHighlight: false,
  animationDelay: 0,
  animationRootMargin: "-200px" as UseInViewOptions["margin"],
};

const Reveal: React.FC<Props> = ({
  children,
  className,
  containerClassName,
  options,
}) => {
  const { verticalCenter, revealHighlight } = { ...defaultOptions, ...options };

  // Starts as `true` on purpose: the first observation then uses the mobile
  // "0px" margin, so anything already on screen at load is revealed. The
  // desktop "-200px" margin would otherwise never reveal content near the top
  // of the page.
  const isMobile = useMediaQuery("(max-width: 768px)", true);

  // Keep the element on its own GPU layer only while it animates. A permanent
  // will-change on every revealed block holds dozens of layers in memory,
  // which makes scrolling heavier on phones.
  const [isAnimating, setIsAnimating] = useState(true);

  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    once: true,
    margin: isMobile
      ? "0px"
      : options?.animationRootMargin || defaultOptions.animationRootMargin,
  });

  const animationControls = useAnimation();

  const variants = {
    initial: { opacity: 0, y: 70 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: isMobile
          ? 0
          : options?.animationDelay || defaultOptions.animationDelay,
        duration: 0.8,
        ease: cubicBezier(0.17, 0.55, 0.55, 1),
      },
    },
  };

  useEffect(() => {
    // console.log("isInView", isInView, ref.current);

    if (isInView) {
      animationControls.start("visible");

      if (revealHighlight) {
        setTimeout(() => {
          ref.current?.setAttribute("data-highlight", "true");
        }, 250);
      }
    }
  }, [isInView, animationControls, revealHighlight]);

  useEffect(() => {
    if (revealHighlight) {
      ref.current?.setAttribute("data-highlight", "false");
    }
  }, [revealHighlight]);

  return (
    <div
      // className={
      //   className
      //     ? className + "  border-2 bg-blue-300"
      //     : "border-2 bg-blue-300 "
      // }
      className={className || ""}
      ref={ref}
    >
      <motion.div
        className={[
          verticalCenter &&
            "flex h-full w-full flex-col items-center justify-center",
          isAnimating && "will-change-transform",
          containerClassName,
        ]
          .filter(Boolean)
          .join(" ")}
        variants={variants}
        initial="initial"
        animate={animationControls}
        onAnimationComplete={(definition) => {
          if (definition === "visible") setIsAnimating(false);
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default Reveal;
