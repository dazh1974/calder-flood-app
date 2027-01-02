# Monitoring data

## Acquisition

Start with the Environment Agency. Give each provider an adapter for station discovery, current and historical observations, normalisation, quality flags, attribution, licence metadata, rate limits and errors.

Poll incrementally at configurable intervals aligned with publication schedules and provider restrictions. Avoid redundant requests, retry failures with exponential backoff and respect rate limits. Detect missing observations, recover gaps automatically after outages and support manual administrative refreshes.

## Historical coverage

Acquire as much licensed history as available in stages. Target 30 days during initial development, one year for the first vertical slice, five years for the monitoring MVP and the full available archive in subsequent releases. Prioritise significant floods for validation and replay.

## Retention

Preserve original measurement resolution wherever possible. Retain original observations indefinitely subject to licensing and cost, and processed observations and historical aggregates indefinitely where practical. Archive raw provider responses in Azure Blob Storage. Keep forecasts for accuracy evaluation. Initially retain application logs for 30 days and diagnostic traces for seven days.

## Measurement conventions

Keep original values, units and timestamps alongside normalised measurements. Apply the [observation quality rules](engineering.md#observation-quality).

| Quantity | Standard unit |
| --- | --- |
| River level and elevation | m |
| Rainfall | mm |
| River discharge | m³/s |
| Rate of river-level change | cm/h |

Store normalised timestamps in UTC and display them in Europe/London by default. Record coordinate reference systems and vertical datums explicitly.

## Geospatial reference systems

| Use | Reference system |
| --- | --- |
| UK spatial processing | British National Grid (EPSG:27700) |
| Geographic interchange | WGS 84 (EPSG:4326) |
| 2D web mapping | Web Mercator (EPSG:3857) |
| 3D globe rendering | Earth-centred, Earth-fixed WGS 84 (EPSG:4978) |
| UK terrain elevations | Ordnance Datum Newlyn (ODN) |

Preserve source reference systems. Make horizontal and vertical transformations explicit and test them independently.

## Terrain

Target 1 m LiDAR coverage across the catchment where available. Retain original-resolution sources and use finer data where beneficial. Maintain separate bare-earth terrain, surface and hydrologically conditioned models. Generate multiple levels of detail for rendering, including coarser terrain for initial loading and less powerful devices. Keep rendering optimisations out of modelling inputs.

## Structures

For bridges, culverts and flood defences, retain available structure type, location, geometry, crest and opening elevations, dimensions, flow restrictions, sources, confidence and historical modifications. Keep hydraulic properties separate from display geometry.

## Coverage and provenance

Identify gaps in geographical coverage. Use lower-resolution substitutes where appropriate and preserve their provenance. Prevent hydraulic calculations where the available inputs cannot support them.

Use the [glossary](../GLOSSARY.md) classifications to explain how each value was produced. Record uncertainty and quality separately. Preserve overlapping descriptions where applicable, such as a simulated forecast.

## Model validation

Use separate historical events for calibration and validation. Compare results with recorded river levels, documented flood extents and independent reference datasets. Report quantitative errors, version the model configuration and generate reproducible validation reports. Require documented validation before presenting model outputs as predictive information.

## Processing

Use GDAL for raster and vector processing, Rasterio for raster manipulation, GeoPandas for vector analysis, Shapely for geometry operations and PyProj for coordinate transformations. Use PDAL for LiDAR point clouds, WhiteboxTools for hydrological terrain analysis and PostGIS for spatial storage and queries.

Automate tiled processing with parallel execution, incremental updates and resumable checkpoints. Validate inputs and outputs. Use Cloud Optimized GeoTIFFs for suitable rasters. Run locally during development and support cloud execution when justified.

Version each output dataset and generate a manifest automatically. Record source provenance, configuration and processing version so the dataset can be reproduced.

## Todmorden observation worker

After `pnpm install --frozen-lockfile`, run `pnpm --filter ingestion todmorden` from the repository root. This one-shot command needs internet access and writes JSON to stdout and diagnostics to stderr. It makes no database writes. Inspect the timestamp before using a reading. The latest published measurement may be delayed.

[Station 8205](https://check-for-flooding.service.gov.uk/station/8205) maps to [EA station F1207](https://environment.data.gov.uk/flood-monitoring/id/stations/F1207) on the River Calder at 53.716861, -2.096931 (WGS 84 latitude, longitude). The response includes three stage measures. Only `F1207-level-stage-i-15_min-m` supplies instantaneous stage in metres every 900 seconds. The worker reads its embedded latestReading, checks the observation identifier and retains the original timestamp and value alongside UTC and metres.

The EA reports stageScale.datum as 123.45. The unit code `m` leaves the vertical reference unspecified in the [EA API reference](https://environment.data.gov.uk/flood-monitoring/doc/reference). Keep the datum as supplied. Do not add it to the observation or interpret stage as flood depth. An absent provider quality flag yields null and a warning. Missing required metadata, unexpected measure or reading fields and malformed data fail the command. HTTP 429 and 503 allow two retries with one and two second minimum delays. Retry-After above 30 seconds stops the run. Each request times out after 15 seconds.

Run `pnpm --filter ingestion test` offline after installation. The [fixture](../workers/ingestion/src/station.json) is the station response retrieved on 2 January 2027, reformatted as JSON. Tests add synthetic forecast and malformed entries in memory.

> this uses Environment Agency flood and river level data from the real-time data API (Beta)

The Environment Agency supplies the fixture under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
