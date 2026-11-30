import app from "./src/api/index.ts";
import site from "./website.config.json";

Bun.serve({
  hostname: "0.0.0.0",
  port: Number(process.env.PORT || site.port),
  fetch: app.fetch,
});
