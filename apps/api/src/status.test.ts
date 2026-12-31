import { test, expect } from "vitest";
import { createApi } from "./status.js";
test("reports outages without leaking details and recovers", async () => {
  let down = true;
  const app = createApi(async () => {
    if (down) throw Error("secret");
    return ["timescaledb", "postgis"];
  });
  const response = await app.inject("/api/health");
  expect(response.statusCode).toBe(503);
  expect(response.json()).toEqual({ database: "offline" });
  down = false;
  expect((await app.inject("/api/health")).json()).toEqual({
    database: "ready",
  });
  await app.close();
});
test("requires both extensions", async () => {
  const app = createApi(async () => ["postgis"]);
  expect((await app.inject("/api/health")).json()).toEqual({
    database: "missing extensions",
  });
  await app.close();
});
