import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import { fileURLToPath } from "node:url";

const page = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss(), cloudflare()],
  environments: {
    client: {
      build: {
        // Svi fajlovi idu pod /rezervacije/, da bi forma radila i kada se
        // putanja kucaboema.rs/rezervacije* usmeri na ovu aplikaciju.
        assetsDir: "rezervacije/assets",
        rolldownOptions: {
          input: {
            staff: page("./index.html"),
            guest: page("./rezervacije/index.html"),
          },
        },
      },
    },
  },
});
