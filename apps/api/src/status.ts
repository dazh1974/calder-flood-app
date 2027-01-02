import {
  Controller,
  Get,
  Inject,
  Module,
  ServiceUnavailableException,
} from "@nestjs/common";
import { Database } from "./database.js";

@Controller("api")
class HealthController {
  constructor(@Inject(Database) private readonly database: Database) {}
  @Get("health")
  async check() {
    let names: string[];
    try {
      names = await this.database.extensions();
    } catch {
      throw new ServiceUnavailableException({ database: "offline" });
    }
    if (!["timescaledb", "postgis"].every((name) => names.includes(name))) {
      throw new ServiceUnavailableException({ database: "missing extensions" });
    }
    return { database: "ready" };
  }
}

@Module({ controllers: [HealthController], providers: [Database] })
export class HealthModule {}
