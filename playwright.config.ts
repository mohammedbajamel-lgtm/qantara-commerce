import { defineConfig, devices } from "@playwright/test";
import path from "node:path";

const nodeBin = process.execPath;
const nextBin = path.join(process.cwd(), "node_modules/next/dist/bin/next");

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: "http://127.0.0.1:3055",
    trace: "off",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: `"${nodeBin}" "${nextBin}" start -p 3055 -H 127.0.0.1`,
    url: "http://127.0.0.1:3055",
    reuseExistingServer: true,
    timeout: 30_000,
  },
});
