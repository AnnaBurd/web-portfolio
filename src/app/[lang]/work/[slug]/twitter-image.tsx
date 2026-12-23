// Reuse the Open Graph image for the Twitter/X card, including its
// generateStaticParams so this route is pre-rendered statically too.
export {
  default,
  alt,
  size,
  contentType,
  generateStaticParams,
} from "./opengraph-image";

// Segment config has to be declared here: Next reads it statically and
// ignores a re-exported value.
export const dynamicParams = false;
