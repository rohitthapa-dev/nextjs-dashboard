import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),

  // ADD THIS CONFIGURATION OBJECT:
  {
    settings: {
      react: {
        version: "19.0", // Forces version 19 and prevents the getFilename crash
      },
    },
  },
]);

export default eslintConfig;
