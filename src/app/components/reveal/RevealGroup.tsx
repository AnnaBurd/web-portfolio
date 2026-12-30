"use client";

import { useInView, type UseInViewOptions } from "framer-motion";
import { createContext, useContext, useRef } from "react";

import useTurn, { type Turn } from "./useTurn";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Where the point sits that has to be on screen first, as Tailwind classes. */
  startPoint?: string;
};

// The huge top margin counts everything already scrolled past as seen, so a
// fast scroll or a jump to an anchor never leaves empty gaps behind.
export const viewMargin: UseInViewOptions["margin"] = "100000px 0px -10% 0px";

// Low enough that a good part of the project's picture is visible
const projectStartPoint =
  "top-[min(50%,15rem)] sideways:top-[65%] md:top-[min(50%,24rem,60svh)] lg:top-[min(60%,19rem)]";

const GroupContext = createContext<Turn | null>(null);

/** How far the surrounding group is, null outside of a group. */
export const useRevealGroup = () => useContext(GroupContext);

/**
 * Blocks that belong together, such as a project's text and picture, play as
 * one sequence: every Reveal inside counts its delay from the same moment.
 * Groups take turns, see useTurn.
 */
const RevealGroup: React.FC<Props> = ({
  children,
  className = "",
  startPoint = projectStartPoint,
}) => {
  const groupRef = useRef<HTMLDivElement>(null);
  const pointRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(pointRef, { once: true, margin: viewMargin });
  const turn = useTurn(groupRef, isInView);

  return (
    <GroupContext.Provider value={turn}>
      <div ref={groupRef} className={`relative ${className}`}>
        <span
          ref={pointRef}
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 h-px w-px ${startPoint}`}
        />
        {children}
      </div>
    </GroupContext.Provider>
  );
};

export default RevealGroup;
