// Creates the employees table from database/schema.sql
const fs = require("fs");
const { Client } = require("pg");

(async () => {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  await client.query(fs.readFileSync("database/schema.sql", "utf8"));
  await client.end();
  console.log("Database ready");
})().catch((err) => {
  console.error("Setup failed:", err.message);
  process.exit(1);
});
