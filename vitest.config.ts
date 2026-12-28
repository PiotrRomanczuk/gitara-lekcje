import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/** Alias `@/` jak w tsconfig — bez tego testy modułów importujących `@/lib/...` nie startują. */
export default defineConfig({
  test: { exclude: ["e2e/**", "node_modules/**", ".claude/**"] },
  resolve: { alias: { "@": fileURLToPath(new URL("./", import.meta.url)) } },
});
