import path from "node:path";
import { fileURLToPath } from "url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import Components from "unplugin-vue-components/vite";
import tailwindcss from "@tailwindcss/vite";
import RekaResolver from "reka-ui/resolver";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    Components({
      dts: true,
      resolvers: [RekaResolver()],
    }),
  ],
  server: {
    host: "127.0.0.1",
    port: 5173,
    allowedHosts: ["*rheia.my.id", "app.rheia.my.id"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
