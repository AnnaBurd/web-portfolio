import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

import { sidewaysPhone } from "./src/app/screens";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      transitionTimingFunction: {
        "in-sine": "cubic-bezier(0.12, 0, 0.39, 0)",
        "out-sine": "cubic-bezier(0.61, 1, 0.88, 1)",
      },
    },
  },
  plugins: [
    require("@tailwindcss/container-queries"),
    // Plugin variants come before md: and lg: in the CSS. The extra html makes
    // the selector stronger, so that sideways: still wins over them.
    plugin(({ addVariant }) =>
      addVariant("sideways", `@media ${sidewaysPhone} { html & }`),
    ),
  ],
};
export default config;
