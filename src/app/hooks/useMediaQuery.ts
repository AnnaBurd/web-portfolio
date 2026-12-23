import { useEffect, useState } from "react";

/**
 * Whether a CSS media query matches. Unlike a resize listener, this only
 * re-renders when the result flips, so mobile browsers resizing the viewport
 * while the address bar hides during scroll don't re-render every caller.
 *
 * `initialValue` is used for the server render and the first client render,
 * before the query can be read.
 */
export function useMediaQuery(query: string, initialValue = false): boolean {
  const [matches, setMatches] = useState(initialValue);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const update = () => setMatches(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, [query]);

  return matches;
}
