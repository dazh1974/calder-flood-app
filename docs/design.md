# Interface design

The [roadmap](roadmap.md) introduces these patterns in stages. Apply the [engineering standards](engineering.md) from the first release.

## Visual language

Give the map the full screen, with floating controls and collapsible panels. Use clean typography, consistent spacing and blue and teal accents in light and dark themes. Reserve warning colours for flood information and pair them with text or symbols.

## Desktop

Place search, alerts, settings and theme controls in the header. Use a collapsible left panel for the overview, warnings, river levels, rainfall and saved places. Group the 2D/3D switch, zoom, layers and location controls along the map's right edge.

Selecting a feature opens a contextual panel with relevant readings, graphs and details. Place the shared timeline along the bottom with playback controls and a return to live conditions.

## Mobile

Use a full-screen map with floating search, persistent warning indicators, a compact timeline and bottom navigation. Show feature details in expandable bottom sheets. Keep controls within thumb reach and support portrait and landscape layouts.

## Monitoring station details

Show the following where supported by the source data, in the desktop panel or mobile bottom sheet.

- Identify the station by name, identifier, watercourse and coordinates.
- Show the latest river level in metres alongside its observation time, freshness, trend and rate of change.
- Label the reference height. Explain that a station-relative reading measures height above the station datum and differs from water depth and elevation above sea level.
- Provide an interactive historical graph, the typical range, recorded minimum and maximum levels and relevant flood thresholds.
- Name the data provider and include its attribution.

## Charts

Wrap Apache ECharts in reusable React components. Synchronise charts with the map timeline and provide accessible tables. Support interactive time series, station comparisons, rainfall bars, river-level thresholds, historical event overlays and forecast uncertainty bands as their data becomes available.

### Station history

Default to the last 24 hours. Offer 6, 24 and 48 hours, 7 and 30 days, 1 year and a custom date range. Keep the graph synchronised with the main map timeline.

Support zooming, panning, hover and touch tooltips, and optional flood threshold overlays. Aggregate longer periods automatically while preserving peaks and showing gaps wherever observations are missing. Allow CSV export of the selected observations.

### River-level trends

Show the change since the previous observation and over the past hour and three hours. Display rates in centimetres per hour with the calculation period. Use actual elapsed time between observations to account for irregular intervals.

Pair each indicator with its label. Use rapidly rising (↑↑), rising (↑), steady (→), falling (↓), rapidly falling (↓↓) or insufficient data (—). Configure thresholds per station and validate them against historical readings so minor measurement fluctuations count as steady. Keep calculated trends for historical exploration and distinguish them from official provider classifications.

### Observation quality

Show quality separately from freshness. Label readings as valid, provisional, suspect or invalid and show missing observations as gaps. Distinguish questionable readings on graphs and identify whether the provider or the app supplied each assessment. Never silently interpolate missing readings.

## 3D environment and water

Start with extruded building footprints and estimated heights. Progress to LiDAR-derived heights, detailed roof and architectural geometry, then photorealistic textures. Retain height provenance and distinguish estimates from measurements.

Follow actual watercourses with a dynamic river surface. Use verified station datums to derive water elevations and represent gradients along the channel. Distinguish measured, interpolated and simulated values. Never extend a single gauge reading across the entire river. Support flow-direction animation, transparency controls, reflections, realistic water materials, historical playback and future hydraulic simulation outputs.

Offer independently selectable historical flood extents, official flood risk areas and modelled inundation layers. Show sources and uncertainty for each. Where data supports them, offer depth colour gradients, optional depth markers at selected locations and animated flood progression.

Treat bridges, culverts and flood defences as selectable features. Maintain separate visual and hydraulic representations so rendered structures do not inadvertently block simulated flow.

### Terrain exploration

Introduce point elevations, distance and area measurements, elevation profiles between selected points, river cross-sections and slope views progressively. Support catchment boundaries, flow directions and identification of upstream contributing areas. Add vertical exaggeration, clipping and cutaway views, and water depth inspection where supported. Label exaggerated terrain and estimated elevations clearly.

## Accuracy and uncertainty

Offer a coverage overlay showing missing data and distinguish estimated geometry. Make the measured, derived, interpolated, estimated, simulated and forecast classifications accessible in legends, tooltips, graphs and panels. Explain uncertainty separately.

Where a reliable 3D water surface cannot be calculated, show verified channel geometry and measured levels at stations. Explain which inputs are missing. Label any illustrative water explicitly and withhold unsupported elevations and inundation extents. Never infer property-level flooding from one gauge reading.

### Data and Methodology

Provide a dedicated section covering providers, licences, collection frequencies, measurement definitions, calculations, models, limitations, validation results, dataset versions, last processing timestamps and uncertainty.

## Design system

Build reusable components with Tailwind CSS and shadcn/ui. Document them in Storybook with semantic colour tokens, typography and spacing scales, and responsive layout patterns.

Cover map controls, legends, alerts, warnings, data freshness and charts. Include loading, empty and error states. Test accessibility and visual regressions across themes and screen sizes.
