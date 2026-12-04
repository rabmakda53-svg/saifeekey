import { createRequire } from "node:module";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

const require = createRequire(import.meta.url);
const reactRouterPlugins = reactRouter as unknown as () => any[];
export default defineConfig({
  envDir: "..",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "app"),
      "@tabler/icons-react": path.resolve(
        path.dirname(require.resolve("@tabler/icons-react")),
        "../esm/tabler-icons-react.mjs",
      ),
    },
  },
  ssr: {
    noExternal: ["@tabler/icons-react"],
  },
  optimizeDeps: {
    include: ["secure-json-parse"],
    entries: [
      "app/entry.client.tsx",
      "app/root.tsx",
      "app/components/layout/{Layout,Sidebar}.tsx",
      "app/components/chat/ChatRouteContent.tsx",
      "app/routes/{home,chat.$threadId}.tsx",
    ],
  },
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    fs: {
      allow: [path.resolve(__dirname, "..")],
    },
    proxy: {
      "/_agent-native": "http://127.0.0.1:8080",
      "/api": "http://127.0.0.1:8080",
      "/mcp": "http://127.0.0.1:8080",
    },
  },
  plugins: [tailwindcss(), ...reactRouterPlugins()],
});
