import prettier from "eslint-config-prettier"
import { includeIgnoreFile } from "@eslint/compat"
import js from "@eslint/js"
import globals from "globals"
import { fileURLToPath } from "node:url"
import ts from "typescript-eslint"
import simpleImportSort from "eslint-plugin-simple-import-sort"
import tsdoc from "eslint-plugin-tsdoc"
import unicorn from "eslint-plugin-unicorn"
import namespaceMatchesFilename from "./lint/namespaceMatchesFilename.js"

const gitignorePath = fileURLToPath(new URL("./.gitignore", import.meta.url))

const eslintRules = {
  // Disallow relative imports for better visibility into module coupling
  // "no-restricted-imports": ["error", { patterns: [".*"] }],

  // Disable eslint rules in favor of typescript-specific alternatives in @typescript-eslint
  "default-param-last": "off",
  "no-dupe-class-members": "off",
  "no-invalid-this": "off",
  "no-loop-func": "off",
  "no-shadow": "off",
}

const localRules = {
  // Require that namespace name match filename or directory+filename
  "local/namespace-matches-filename": ["error"],
}

const simpleInputSortRules = {
  // Sort imports for consistency
  "simple-import-sort/imports": [
    "error",
    {
      groups: [
        // Side effect imports
        ["^\\u0000"],

        // 3rd party packages
        [
          "^api",
          "^@codemirror",
          "^@eslint",
          "^eslint-config-prettier",
          "^eslint-plugin-simple-import-sort",
          "^eslint-plugin-tsdoc",
          "^eslint-plugin-unicorn",
          "^fs",
          "^happy-dom",
          "^jest-extended",
          "^globals",
          "^@lezer",
          "^@mobily",
          "^node:",
          "^strong-mock",
          "^type-fest",
          "^typescript-eslint",
          "^vite-plugin-devtools-json",
          "^vite-tsconfig-paths",
          "^vite",
          "^@vitest",
          "^vitest",
        ],

        // 3rd party package extensions
        ["^#ext"],

        // Inter-process communication
        ["^#cmExtension-ipc", "^#joplinPlugin-ipc"],

        // Joplin plugin
        ["^#joplinPlugin"],

        // Content script (Joplin -> CodeMirror)
        ["^#contentScript"],

        // CodeMirror extension
        ["^#cmExtension"],

        // Absolute imports and other imports
        ["^"],

        // Relative imports (anything that starts with a dot)
        ["^\\."],
      ],
    },
  ],
}

const tsdocRules = {
  // Check TSDoc syntax for consistency
  "tsdoc/syntax": "error",
}

const typescriptEslintRules = {
  // Allow typescript namespaces for module-defined code organization and declaration merging
  "@typescript-eslint/no-namespace": "off",

  // Disallow `if (value)` checks which match `""`, `0`, and `NaN` to prevent potential bugs
  "@typescript-eslint/strict-boolean-expressions": [
    "error",
    { allowNullableObject: false, allowNumber: false, allowString: false },
  ],

  // Disable specification of `public` on members for brevity
  "@typescript-eslint/explicit-member-accessibility": ["error", { accessibility: "no-public" }],

  // Require explicit return and argument types on exported functions and class members
  // to define explicit interfaces that can't unintentionally change on refactor
  "@typescript-eslint/explicit-module-boundary-types": "error",
  "@typescript-eslint/explicit-function-return-type": [
    "error",
    { allowConciseArrowFunctionExpressionsStartingWithVoid: true, allowExpressions: true },
  ],

  // Define naming conventions for variables, etc.
  "@typescript-eslint/naming-convention": [
    "error",

    // Require strict camel case by default
    {
      selector: "default",
      format: ["strictCamelCase"],
      leadingUnderscore: "allow",
      trailingUnderscore: "allow",
    },

    // Allow pascal case for functions which mimic class constructors / factories
    { selector: "function", format: ["PascalCase", "strictCamelCase"] },

    // Disable for properties in object literals, since these are often library-defined
    { selector: "objectLiteralProperty", format: null },

    // Allow properties to have underscores to represent `unused` and `reserved` identifiers
    {
      selector: "property",
      format: ["strictCamelCase"],
      leadingUnderscore: "allow",
      trailingUnderscore: "allow",
    },

    // Require types to be pascal case
    { selector: "typeLike", format: ["PascalCase"] },

    // Allow pascal case for variables that mimic singleton objects and class instances
    {
      selector: "variable",
      format: ["PascalCase", "strictCamelCase"],
      leadingUnderscore: "allow",
      trailingUnderscore: "allow",
    },

    // Allow pascal case for default and namespace imports
    { selector: "import", format: ["PascalCase", "strictCamelCase"] },
  ],

  // Allow unused vars that begin with an underscore
  "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],

  // Require default parameters to be last to allow function calls to omit optional tail arguments
  "@typescript-eslint/default-param-last": "error",

  // Prevent overwriting declarations due to typos
  "@typescript-eslint/no-dupe-class-members": "error",

  // Prevent use of `this` outside classes and class-like objects where it may be undefined
  "@typescript-eslint/no-invalid-this": "error",

  // Disallow unsafe closures inside of loops
  "@typescript-eslint/no-loop-func": "error",

  // Disallow shadowing variables which can make code unintuitive and can lead to unexpected results
  "@typescript-eslint/no-shadow": "error",

  // Disallow unnecessary qualifiers for brevity
  "@typescript-eslint/no-unnecessary-qualifier": "error",

  // Require `readonly` on private class members that are never modified for clarity
  "@typescript-eslint/prefer-readonly": "error",

  // Disallow `Array#sort` without params since it performs an unintuitive lexicographical sort,
  // even for numbers (e.g. `[20, 10, 2].sort()` becomes `[10, 2, 20]` instead of `[2, 10, 20]`)
  "@typescript-eslint/require-array-sort-compare": "error",

  // Require type unions in switch statements to contain a case for every type in the union
  // to prevent overlooking necessary changes when adding new types
  "@typescript-eslint/switch-exhaustiveness-check": "error",
}

const unicornRules = {
  // Require function definition at the highest scope possible for performance and readability
  "unicorn/consistent-function-scoping": "error",

  // Require `new` with built-ins for consistency (e.g. `new RegExp()` instead of `RegExp()`)
  "unicorn/new-for-builtins": "error",

  // Disallow use of `null` in favor of `undefined` for consistency, power, and less confusion
  "unicorn/no-null": "error",

  // Disallow use of `Array#indexOf` and `Array#some` when `Array#includes` is clearer
  "unicorn/prefer-includes": "error",

  // Disallow use of ternary operator when a logical operator serves the same purpose
  "unicorn/prefer-logical-operator-over-ternary": "error",

  // Prefer use of more-efficient and more-powerful DOM APIs
  "unicorn/prefer-modern-dom-apis": "error",

  // Prefer use of `String#trimStart/End` over `String#trimLeft/Right` since text direction varies
  "unicorn/prefer-string-trim-start-end": "error",

  // Prefer use of more descriptive and consistent `TypeError` over `Error` for type check failures
  "unicorn/prefer-type-error": "error",

  // Require explicit specification of separator in `Array#join` for clarity over the default of `,`
  "unicorn/require-array-join-separator": "error",

  // Require braces in non-empty cases of switch statements for clarity
  "unicorn/switch-case-braces": "error",

  // Require the use of `new` when throwing `Error`s for consistency
  "unicorn/throw-new-error": "error",
}

export default ts.config(
  includeIgnoreFile(gitignorePath),
  js.configs.recommended,
  ...ts.configs.recommendedTypeChecked,
  ...ts.configs.stylisticTypeChecked,
  prettier,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    plugins: {
      local: {
        rules: {
          "namespace-matches-filename": namespaceMatchesFilename,
        },
      },
      tsdoc,
      "simple-import-sort": simpleImportSort,
      unicorn,
    },
    rules: {
      // typescript-eslint strongly recommend that you do not use the no-undef lint rule on TypeScript projects.
      // see: https://typescript-eslint.io/troubleshooting/faqs/eslint/#i-get-errors-from-the-no-undef-rule-about-global-variables-not-being-defined-even-though-there-are-no-typescript-errors
      "no-undef": "off",

      ...eslintRules,
      ...localRules,
      ...simpleInputSortRules,
      ...tsdocRules,
      ...typescriptEslintRules,
      ...unicornRules,
    },
  },
  {
    files: ["**/*.ts"],
    languageOptions: {
      parserOptions: {
        projectService: true,
        parser: ts.parser,
      },
    },
  },
  {
    ignores: [".prettierrc.mjs", "eslint.config.js", "lint/namespaceMatchesFilename.js"],
  },
)
