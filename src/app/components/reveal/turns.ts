import { twoColumns } from "@/app/screens";

/** Groups that wait for their turn or are playing right now. */
const queue = new Set<Element>();

export const joinQueue = (group: Element) => queue.add(group);
export const leaveQueue = (group: Element) => queue.delete(group);

/** The groups above this one that are not done yet. */
export const groupsBefore = (group: Element) =>
  Array.from(queue).filter(
    (other) =>
      other.compareDocumentPosition(group) & Node.DOCUMENT_POSITION_FOLLOWING,
  );

/** The reader jumped over the group: most of it is above the screen already. */
export const isPassed = (group: Element) => {
  const { bottom, height } = group.getBoundingClientRect();
  return bottom < height / 2;
};

/**
 * The reader has moved on, and only the end of the group is still visible at the
 * top of the screen. In one column that end is just text, the picture above it
 * is gone earlier.
 */
export const isLeftBehind = (group: Element) => {
  const part = window.matchMedia(twoColumns).matches ? 0.35 : 0.48;
  return group.getBoundingClientRect().bottom < window.innerHeight * part;
};

/** The CSS animations that bring a group in, without endless ones like blinking. */
const introAnimations = (group: Element) =>
  group
    .getAnimations({ subtree: true })
    .filter(
      (animation) =>
        animation instanceof CSSAnimation &&
        animation.effect?.getTiming().iterations !== Infinity,
    );

export const finishIntro = (group: Element) =>
  introAnimations(group).forEach((animation) => animation.finish());

export const introFinished = (group: Element) =>
  Promise.allSettled(
    introAnimations(group).map((animation) => animation.finished),
  );
