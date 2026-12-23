import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

const alias = { "@": fileURLToPath(new URL(".", import.meta.url)) };

export default defineConfig({
  test: {
    projects: [
      {
        resolve: { alias },
        test: { name: "node", environment: "node", include: ["tests/**/*.test.ts"] },
      },
      {
        /* Components, blocks and screens, rendered into a DOM. */
        resolve: { alias },
        test: { name: "dom", environment: "jsdom", include: ["tests/**/*.test.tsx"], setupFiles: ["tests/setup-dom.ts"], testTimeout: 15_000 },
      },
    ],
  },
});
