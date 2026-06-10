import { createApp } from "./app.js";
import { config } from "./config.js";
import { closePool } from "./db/pool.js";

const app = createApp();
const server = app.listen(config.port, () => {
  console.log(`user-service listening on port ${config.port}`);
});

async function shutdown(signal) {
  console.log(`${signal} received, shutting down user-service`);

  server.close(async () => {
    await closePool();
    process.exit(0);
  });
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
