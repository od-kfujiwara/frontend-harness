import react from "@vitejs/plugin-react";
import { defaultExclude, defaultInclude, defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    exclude: [...defaultExclude, ".stryker-tmp/**"],
    coverage: {
      include: ["src/**/*.{js,jsx,ts,tsx}"],
      exclude: defaultInclude,
    },
  },
});
