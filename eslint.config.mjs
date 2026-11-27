import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import imago from "./lint/imago-plugin.js";

const effectHooksOnlyInHooks = {
  paths: [
    {
      name: "react",
      importNames: ["useEffect", "useLayoutEffect"],
      message: "Effects live in a hooks/ module with a single job. Use or write a hook there.",
    },
  ],
};

const config = [
  { ignores: [".next/**", "out/**", "node_modules/**", "next-env.d.ts", "lint/**", "e2e/**"] },
  ...nextVitals,
  ...nextTypescript,
  {
    plugins: { imago },
    rules: {
      "imago/one-function-per-file": "error",
      "no-restricted-imports": ["error", effectHooksOnlyInHooks],
      "no-restricted-syntax": [
        "error",
        { selector: "MemberExpression[property.name=/^use(Layout)?Effect$/]", message: "Effects live in hooks/." },
      ],
      complexity: ["error", 8],
      "max-depth": ["error", 3],
      "max-params": ["error", 4],
      "max-lines": ["error", { max: 120, skipBlankLines: true, skipComments: true }],
      "max-lines-per-function": ["error", { max: 60, skipBlankLines: true, skipComments: true }],
      "no-nested-ternary": "error",
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": "error",
      "@typescript-eslint/explicit-function-return-type": ["error", { allowExpressions: true }],
      eqeqeq: "error",
    },
  },
  { files: ["**/index.ts", "**/index.tsx"], rules: { "imago/barrel-only-reexports": "error" } },
  { files: ["**/hooks/**"], rules: { "no-restricted-imports": "off", "no-restricted-syntax": "off" } },
  {
    files: ["**/*.test.ts", "*.config.*"],
    rules: { "imago/one-function-per-file": "off", "max-lines-per-function": "off" },
  },
];

export default config;
