// Links to other sites open in a new tab
export const externalLinkProps = (href?: string) =>
  href?.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
