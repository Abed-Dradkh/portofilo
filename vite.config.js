import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

/** @returns {import('vite').Connect.NextHandleFunction} */
function demoDirectoryIndexMiddleware() {
  return (req, res, next) => {
    const raw = req.url ?? "";
    const path = raw.split("?")[0] ?? "";
    const q = raw.includes("?") ? "?" + raw.split("?").slice(1).join("?") : "";
    if (path === "/demo/automotive") {
      res.writeHead(302, { Location: "/demo/automotive/" + q });
      res.end();
      return;
    }
    if (path === "/demo/automotive/") {
      req.url = "/demo/automotive/index.html" + q;
      next();
      return;
    }
    if (path === "/demo/atelier-meridian") {
      res.writeHead(302, { Location: "/demo/atelier-meridian/" + q });
      res.end();
      return;
    }
    if (path === "/demo/atelier-meridian/") {
      req.url = "/demo/atelier-meridian/index.html" + q;
    }
    next();
  };
}

export default defineConfig({
  publicDir: "projects",
  plugins: [
    tailwindcss(),
    {
      name: "demo-directory-index",
      enforce: "pre",
      configureServer(server) {
        server.middlewares.use(demoDirectoryIndexMiddleware());
      },
      configurePreviewServer(server) {
        server.middlewares.use(demoDirectoryIndexMiddleware());
      },
    },
  ],
});
