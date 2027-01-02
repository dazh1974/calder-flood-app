import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "smoke",
  use: { channel: process.env.CHROME_CHANNEL },
});
