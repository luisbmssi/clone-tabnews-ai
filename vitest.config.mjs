import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: "./tests/setup/server.js",
    // A home só termina de responder depois de consultar a API do TabNews.
    testTimeout: 30_000,
  },
});
