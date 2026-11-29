import { defineConfig } from "@playwright/test";

/** Wymaga wcześniejszego `npm run build`; własny port, żeby nie trafić w inny serwer deweloperski na :3000. */
export default defineConfig({
  testDir: "./e2e",
  webServer: { command: "npx next start -p 3411", url: "http://localhost:3411", timeout: 60_000, reuseExistingServer: false },
  use: { baseURL: "http://localhost:3411" },
});
