import ts from "typescript-eslint";
export default ts.config(
  { ignores: ["**/dist/**"] },
  ...ts.configs.recommended,
  {
    files: ["workers/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: ["**/apps/**", "api", "web"] },
      ],
    },
  },
  ...["web", "api"].map((app) => ({
    files: [`apps/${app}/**/*.{ts,tsx}`],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "**/workers/**",
                "ingestion",
                `**/${app === "web" ? "api" : "web"}/**`,
                app === "web" ? "api" : "web",
                ...(app === "web"
                  ? ["pg", "drizzle-orm", "drizzle-orm/*"]
                  : []),
              ],
              message: "Keep web and API separate.",
            },
          ],
        },
      ],
    },
  })),
);
