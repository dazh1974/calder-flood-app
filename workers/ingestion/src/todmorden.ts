import { setTimeout as wait } from "node:timers/promises";
import { z } from "zod";

const base = "http://environment.data.gov.uk/flood-monitoring";
const stationId = base + "/id/stations/F1207";
const series = "F1207-level-stage-i-15_min-m";
const measureId = base + "/id/measures/" + series;
const station = z.object({
  meta: z.object({
    publisher: z.literal("Environment Agency"),
    licence: z.literal(
      "http://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/",
    ),
  }),
  items: z.object({
    "@id": z.literal(stationId),
    RLOIid: z.literal("8205"),
    stationReference: z.literal("F1207"),
    riverName: z.literal("River Calder"),
    lat: z.number().min(-90).max(90),
    long: z.number().min(-180).max(180),
    stageScale: z.object({ datum: z.number() }),
    measures: z.array(z.object({ "@id": z.string() }).passthrough()),
  }),
});
const stage = z.strictObject({
  "@id": z.literal(measureId),
  stationReference: z.literal("F1207"),
  label: z.string(),
  parameterName: z.literal("Water Level"),
  unit: z.literal("http://qudt.org/1.1/vocab/unit#Meter"),
  type: z.array(
    z.enum([base + "/def/core/Measure", base + "/def/core/WaterLevel"]),
  ),
  station: z.literal(stationId),
  notation: z.literal(series),
  parameter: z.literal("level"),
  qualifier: z.literal("Stage"),
  period: z.literal(900),
  unitName: z.literal("m"),
  valueType: z.literal("instantaneous"),
  latestReading: z.strictObject({
    "@id": z.string().startsWith(base + "/data/readings/" + series + "/"),
    measure: z.literal(measureId),
    date: z.iso.date(),
    dateTime: z.iso.datetime(),
    value: z.number(),
    quality: z.json().optional(),
    qualityFlag: z.json().optional(),
  }),
});

export function parseStation(input: unknown) {
  const { meta, items } = station.parse(input);
  const { stageScale, measures, ...location } = items;
  const matches = measures.filter((m) => m["@id"] === measureId);
  if (matches.length !== 1)
    throw Error("Expected exactly one observed stage series: " + series);
  const { latestReading: source, unitName } = stage.parse(matches[0]);
  const utc = new Date(source.dateTime).toISOString();
  if (
    source.date !== utc.slice(0, 10) ||
    source["@id"] !==
      base +
        "/data/readings/" +
        series +
        "/" +
        source.dateTime.replaceAll(":", "-")
  )
    throw Error("Reading identifier or date disagrees with observation time");
  return {
    ...meta,
    station: location,
    datum: stageScale.datum,
    unitName,
    source,
    quality: source.quality ?? source.qualityFlag ?? null,
    utc,
    metres: source.value,
  };
}

export async function retrieve(
  request: typeof fetch = fetch,
  sleep: (ms: number) => Promise<void> = wait,
) {
  for (let attempt = 0; ; attempt++) {
    const response = await request(
      "https://environment.data.gov.uk/flood-monitoring/id/stations/F1207",
      { signal: AbortSignal.timeout(15000), redirect: "error" },
    );
    if (response.ok) return parseStation(await response.json());
    await response.body?.cancel();
    if (attempt === 2 || ![429, 503].includes(response.status))
      throw Error("EA station request failed: HTTP " + response.status);
    const header = response.headers.get("retry-after");
    let delay = 1000 * 2 ** attempt;
    if (header) {
      const requested = /^\d+$/.test(header)
        ? Number(header) * 1000
        : Date.parse(header) - Date.now();
      if (requested > 30000)
        throw Error(
          "EA HTTP " +
            response.status +
            " requested a long delay. Retry later.",
        );
      if (Number.isFinite(requested)) delay = Math.max(delay, requested);
    }
    await sleep(delay);
  }
}
