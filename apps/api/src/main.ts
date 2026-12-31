import pg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { createApi } from "./status.js";
const pool = new pg.Pool({
  connectionString:
    "postgres://calder_health:local-health@127.0.0.1:55432/calder",
  connectionTimeoutMillis: 2000,
  query_timeout: 2500,
  max: 4,
});
// Idle clients disconnect when Compose stops PostgreSQL.
pool.on("error", () => console.warn("Database connection lost"));
const db = drizzle(pool);
const api = createApi(async () => {
  const result = await db.execute<{ extname: string }>(
    sql`SELECT extname FROM pg_extension`,
  );
  return result.rows.map((row) => row.extname);
});
api.addHook("onClose", async () => pool.end());
await api.listen({ host: "127.0.0.1", port: 3000 });
