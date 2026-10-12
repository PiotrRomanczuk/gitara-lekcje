import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/** Alias `@/` jak w tsconfig — bez tego testy modułów importujących `@/lib/...` nie startują. */
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./", import.meta.url)) } },
});
