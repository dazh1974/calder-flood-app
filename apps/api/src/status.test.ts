import "reflect-metadata";
import {
  FastifyAdapter,
  type NestFastifyApplication,
} from "@nestjs/platform-fastify";
import { Test } from "@nestjs/testing";
import { test, expect, vi } from "vitest";
import { AppModule } from "./app.module.js";
import { Database } from "./database.js";

test("Fastify health route reports missing extensions, outage and recovery", async () => {
  const extensions = vi
    .fn()
    .mockResolvedValueOnce(["postgis"])
    .mockResolvedValueOnce(["timescaledb"])
    .mockRejectedValueOnce(Error("secret"))
    .mockResolvedValueOnce(["postgis", "timescaledb"]);
  const module = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(Database)
    .useValue({ extensions })
    .compile();
  const app = module.createNestApplication<NestFastifyApplication>(
    new FastifyAdapter(),
  );
  await app.init();
  try {
    expect(app.getHttpAdapter().getType()).toBe("fastify");
    for (const database of [
      "missing extensions",
      "missing extensions",
      "offline",
      "ready",
    ]) {
      const response = await app.inject({ method: "GET", url: "/api/health" });
      expect(response.statusCode).toBe(database === "ready" ? 200 : 503);
      expect(response.json()).toEqual({ database });
    }
  } finally {
    await app.close();
  }
});
