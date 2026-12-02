const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const { createApp, seedDemoUsers } = require("./app");
const { ensureDatabase } = require("./config/db");

async function start() {
  ensureDatabase();
  await seedDemoUsers();

  const app = createApp();
  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => {
    console.log(`STSMS server listening on http://localhost:${port}`);
  });
}

start().catch(error => {
  console.error("Failed to start STSMS server:", error);
  process.exitCode = 1;
});
