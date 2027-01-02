import { readFileSync } from "node:fs";
import { expect, test, vi } from "vitest";
import { parseStation, retrieve } from "./todmorden.js";
function fixture() {
  return JSON.parse(
    readFileSync(new URL("./station.json", import.meta.url), "utf8"),
  );
}

test("selects measured stage from mixed series and retains source data", () => {
  const data = fixture();
  const stage = data.items.measures[2];
  data.items.measures.unshift({
    ...stage,
    "@id": "forecast",
    latestReading: { value: 99 },
  });
  expect(parseStation(data)).toMatchObject({
    metres: 0.52,
    utc: "2027-01-02T12:45:00.000Z",
    source: stage.latestReading,
    quality: null,
    datum: 123.45,
  });
  stage.latestReading.quality = "provisional";
  expect(parseStation(data).quality).toBe("provisional");
});
test.each([
  { value: "0.7" },
  { dateTime: "2027-02-30T10:00:00Z" },
  { measure: "other" },
  { "@id": "forecast" },
  { forecast: true },
  { type: "forecast" },
])("rejects invalid observations %j", (change) => {
  const data = fixture();
  Object.assign(data.items.measures[2].latestReading, change);
  expect(() => parseStation(data)).toThrow();
});
test("reports missing datum", () => {
  const data = fixture();
  delete data.items.stageScale.datum;
  expect(() => parseStation(data)).toThrow(/datum/);
});
test("respects retry-after and recovers", async () => {
  const request = vi
    .fn()
    .mockResolvedValueOnce(
      new Response(null, { status: 429, headers: { "Retry-After": "3" } }),
    )
    .mockResolvedValueOnce(Response.json(fixture()));
  const sleep = vi.fn();
  expect((await retrieve(request, sleep)).metres).toBe(0.52);
  expect(sleep).toHaveBeenCalledWith(3000);
});
test("limits throttled requests", async () => {
  const request = vi.fn(async () => new Response(null, { status: 429 }));
  await expect(retrieve(request, vi.fn())).rejects.toThrow(/429/);
  expect(request).toHaveBeenCalledTimes(3);
});

test("rejects a forecast marker on the selected measure", () => {
  const data = fixture();
  data.items.measures[2].forecast = true;
  expect(() => parseStation(data)).toThrow();
});
