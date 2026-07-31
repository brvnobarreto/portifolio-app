import { app } from "./app";
import { env } from "./config/env";
import { migrate } from "./database/migrate";

async function start() {
  // migrate() waits for the database and applies the (idempotent) schema.
  await migrate();

  app.listen(env.port, () => {
    console.log(`Server running on http://localhost:${env.port}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
