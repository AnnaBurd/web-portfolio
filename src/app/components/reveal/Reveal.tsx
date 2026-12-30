"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";

import { useRevealGroup, viewMargin } from "./RevealGroup";

type Props = {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  // In seconds
  delay?: number;
};

/**
 * Lets a block rise in once it is on screen. This only marks the moment with
 * data-seen; the movement is plain CSS, see reveal.css.
 * Anything inside can join in with [data-seen="true"] and var(--wait).
 */
const Reveal: React.FC<Props> = ({
  children,
  className,
  containerClassName,
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isSelfInView = useInView(ref, { once: true, margin: viewMargin });
  const seen = useRevealGroup()?.seen ?? isSelfInView;

  return (
    <div
      ref={ref}
      className={`reveal ${className ?? ""}`}
      data-seen={seen}
      style={{ "--wait": `${delay}s` } as React.CSSProperties}
    >
      <div className={containerClassName}>{children}</div>
    </div>
  );
};

export default Reveal;
