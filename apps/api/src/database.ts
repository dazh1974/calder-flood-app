import { Injectable, type OnModuleDestroy } from "@nestjs/common";
import pg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";

@Injectable()
export class Database implements OnModuleDestroy {
  private readonly pool = new pg.Pool({
    connectionString:
      "postgres://calder_health:local-health@127.0.0.1:55432/calder",
    connectionTimeoutMillis: 2000,
    query_timeout: 2500,
    max: 4,
  });
  // Idle clients disconnect when Compose stops PostgreSQL.
  constructor() {
    this.pool.on("error", () => console.warn("Database connection lost"));
  }
  private readonly db = drizzle(this.pool);
  async extensions() {
    const result = await this.db.execute<{ extname: string }>(
      sql`SELECT extname FROM pg_extension`,
    );
    return result.rows.map((row) => row.extname);
  }
  async onModuleDestroy() {
    await this.pool.end();
  }
}
