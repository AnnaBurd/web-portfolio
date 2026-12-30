// Two dots wide along the left and the bottom edge. Each dot is a dash of zero
// length with a round cap, so the whole pattern is a single path.
const Dots = () => (
  <svg
    width="100%"
    height="100%"
    viewBox="-10 -10 225 401"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMinYMin meet"
    aria-hidden="true"
  >
    <path
      d="M3.5 3.5v375M25.5 3.5v375M47.5 355.5h155M47.5 377.5h155"
      stroke="currentColor"
      strokeWidth="7"
      strokeLinecap="round"
      strokeDasharray="0 22"
    />
  </svg>
);

export default Dots;
