import { type RefObject, useEffect, useMemo, useState } from "react";

import {
  finishIntro,
  groupsBefore,
  introFinished,
  isLeftBehind,
  isPassed,
  joinQueue,
  leaveQueue,
} from "./turns";

/** "passed": the reader jumped over the group, so it is just there. */
export type Seen = boolean | "passed";

export type Turn = { seen: Seen; hasSettled: boolean };

const checkInterval = 60;

// Scrolling faster than this, in pixels per millisecond, is passing through
const passingSpeed = 1.5;

// This many slow checks in a row mean that the reader is looking
const calmChecksNeeded = 2;

// Nobody should look at an empty space for longer than this, in milliseconds
const maxWait = 2000;

/**
 * Decides when a group may start, so that only one thing at a time asks for
 * attention. Nothing starts while the reader is rushing through, and a group
 * lets the ones above it finish first while they are in view.
 */
const useTurn = (
  groupRef: RefObject<Element | null>,
  isInView: boolean,
): Turn => {
  const [seen, setSeen] = useState<Seen>(false);
  const [hasSettled, setHasSettled] = useState(false);

  useEffect(() => {
    const group = groupRef.current;
    if (!isInView || !group) return;

    joinQueue(group);

    const since = performance.now();
    let last = { time: since, scroll: window.scrollY };
    let calmChecks = 0;

    const start = (how: Seen) => {
      clearInterval(timer);
      setSeen(how);
    };

    const timer = setInterval(() => {
      const now = { time: performance.now(), scroll: window.scrollY };
      const speed =
        Math.abs(now.scroll - last.scroll) / Math.max(now.time - last.time, 1);
      last = now;

      if (isPassed(group)) return start("passed");

      calmChecks = speed > passingSpeed ? 0 : calmChecks + 1;
      if (calmChecks < calmChecksNeeded) return;

      const before = groupsBefore(group);
      const isBlocked = !before.every(isLeftBehind);
      if (isBlocked && now.time - since < maxWait) return;

      // What was left behind halfway is complete now, instead of moving on
      // while the reader looks at this group
      before.filter(isLeftBehind).forEach(finishIntro);
      start(true);
    }, checkInterval);

    return () => {
      clearInterval(timer);
      leaveQueue(group);
    };
  }, [groupRef, isInView]);

  useEffect(() => {
    const group = groupRef.current;
    if (!seen || !group) return;
    introFinished(group).then(() => {
      leaveQueue(group);
      setHasSettled(true);
    });
  }, [groupRef, seen]);

  return useMemo(() => ({ seen, hasSettled }), [seen, hasSettled]);
};

export default useTurn;
