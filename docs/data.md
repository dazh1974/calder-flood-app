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
