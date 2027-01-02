import ts from "typescript-eslint";
export default ts.config(
  { ignores: ["**/dist/**"] },
  ...ts.configs.recommended,
  ...["web", "api"].map((app) => ({
    files: [`apps/${app}/**/*.{ts,tsx}`],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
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
