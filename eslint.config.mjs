import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript", "prettier"),
  {
    rules: {
      // General code quality
      "no-console": "warn",
      "prefer-const": "error",
      "no-var": "error",

      // React/Next.js specific rules
      "react/self-closing-comp": "error",
    },
  },
];

export default eslintConfig;
