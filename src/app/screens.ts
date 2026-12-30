/** A phone held sideways: wide enough for two columns, but very low. */
export const sidewaysPhone =
  "(min-width: 560px) and (max-height: 500px) and (orientation: landscape)";

/** Where a project has its text next to the picture, not below it. */
export const twoColumns = `(min-width: 1024px), ${sidewaysPhone}`;

/** The sizes attribute of an image that is narrower next to the text. */
export const imageSizes = (inTwoColumns: string, inOneColumn: string) =>
  `(min-width: 1024px) ${inTwoColumns}, ${sidewaysPhone} ${inTwoColumns}, ${inOneColumn}`;
