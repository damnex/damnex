import type { OxlintConfig } from "oxlint";

type Rules = NonNullable<OxlintConfig["rules"]>;

const OFF_OR_RELAXED: Rules = {
  "react/react-in-jsx-scope": "off",
  "react/incompatible-library": "off",
  "react/preserve-manual-memoization": "off",
  "react/set-state-in-effect": "off",
  "react/exhaustive-effect-dependencies": "off",
  "react/memo-dependencies": "off",
  "react/hooks": "off",
  "react/no-unstable-nested-components": ["error", { allowAsProps: true }],
  "typescript/consistent-return": "off",
  "typescript/no-misused-promises": ["error", { checksVoidReturn: { attributes: false } }],
  "typescript/switch-exhaustiveness-check": ["error", { considerDefaultExhaustiveForUnions: true }],
  "promise/always-return": ["error", { ignoreLastCallback: true }],
  "no-unused-vars": ["error", { ignoreRestSiblings: true }],
  "no-shadow": "off",
  "import/no-unassigned-import": "off",
  "import/no-named-as-default": "off",
  "jsx-a11y/no-autofocus": "off",
  "jsx-a11y/prefer-tag-over-role": "off",
  "jsx-a11y/control-has-associated-label": "off",
  "no-unneeded-ternary": "off",
  "no-useless-concat": "off",
  "typescript/no-unnecessary-boolean-literal-compare": "off",
  "typescript/no-unnecessary-template-expression": "off",
  "typescript/no-unnecessary-type-arguments": "off",
};

const ALSO_ON: Rules = {
  "no-array-constructor": "error",
  "no-case-declarations": "error",
  "no-empty": "error",
  "no-fallthrough": "error",
  "no-prototype-builtins": "error",
  "no-regex-spaces": "error",
  "no-var": "error",
  "prefer-const": "error",
  "prefer-rest-params": "error",
  "prefer-spread": "error",
  "react/rules-of-hooks": "error",
  "typescript/ban-ts-comment": "error",
  "typescript/no-empty-object-type": "error",
  "typescript/no-explicit-any": "error",
  "typescript/no-namespace": "error",
  "typescript/no-require-imports": "error",
  "typescript/no-unsafe-function-type": "error",
};

export default {
  options: { typeAware: true },
  plugins: ["eslint", "typescript", "unicorn", "oxc", "import", "promise", "react", "jsx-a11y"],
  categories: { correctness: "error", suspicious: "error" },
  ignorePatterns: ["dist/**"],
  rules: {
    ...OFF_OR_RELAXED,
    ...ALSO_ON,
    "max-lines": ["error", { max: 600, skipBlankLines: true, skipComments: true }],
  },
} satisfies OxlintConfig;
