import path from "node:path";

import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./app"),
      "@shared": path.resolve(__dirname, "./shared"),
      "../actions/hello": path.resolve(__dirname, "./actions/hello.ts"),
      "../actions/navigate": path.resolve(__dirname, "./actions/navigate.ts"),
      "../actions/provider-api-request": path.resolve(
        __dirname,
        "./actions/provider-api-request.ts",
      ),
      "../actions/view-screen": path.resolve(
        __dirname,
        "./actions/view-screen.ts",
      ),
    },
  },
  test: {
    env: { DATABASE_URL: "pglite:memory" },
    setupFiles: ["./tests/setup.ts"],
    exclude: [
      "**/node_modules/**",
      "**/.git/**",
      "**/dist/**",
      "**/.react-router/**",
    ],
  },
});
