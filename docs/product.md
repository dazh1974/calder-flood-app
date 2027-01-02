# Calder Flood App product specification

## The decision a resident needs to make

A resident looking at a rising river wants to know what has changed locally, what is happening upstream and how recent the evidence is. Bring measurements, official warnings, forecasts and historical context into one place. Serve residents and local businesses first, with more detailed inspection for flood wardens.

Cover all land draining to the River Calder at Luddenden Foot, including tributaries across administrative boundaries. Use the [glossary](../GLOSSARY.md) for the precise scope and vocabulary.

## First demonstrable journey

For v0.1, select the River Calder at Todmorden on a local 2D map or through an accessible control. Inspect the latest observed level, timestamp, source and recent history. Compare the graph and table with the API. Identify the observation series independently of the public station page identifier and exclude forecasts from this journey.

## Public monitoring release

- Open a responsive, installable web app in 2D. Find a location, save it locally without signing in and inspect nearby river and rainfall stations. Switch to 3D without losing the selection, timeline or compatible layers.
- Compare levels, rates of change, upstream conditions and historical observations. See official warnings in their original classifications alongside a plain-language summary of conditions, uncertainty and freshness. Avoid unsupported risk scores. A missing warning offers no assurance of safety.
- Inspect real terrain, buildings, watercourses and infrastructure. Explain the sources and limitations of each layer. Property-level visual detail conveys no guarantee of prediction accuracy.
- Explore history and return directly to live conditions. Preserve downloaded maps, terrain, locations, observations and scenarios as available offline. Show a persistent offline indicator and observation times. Reconnect automatically and label cached readings until refreshed.
- Support desktop, tablet and mobile with adaptive detail and accessible alternatives. See [interface requirements](design.md) and [engineering standards](engineering.md).

## Beyond monitoring

1. **Notifications.** Start with in-app notices and banners, then web push, optional email and potentially SMS subject to cost. Configure categories, locations and thresholds independently. Cover new and changed official alerts, level crossings, rapid rises, significant observed or forecast rainfall, relevant upstream conditions and station outages. Identify app-generated notices separately.
2. **Replay.** Compare documented floods with current conditions in 2D and 3D. Keep Scenario Mode visibly separate from live monitoring. Show sources, assumptions, uncertainty and limitations.
3. **Forecasting.** Use upstream observations, historical records and weather forecasts. Identify official forecasts and app estimates separately. Preserve forecasts for evaluation and suspend dependent predictions when required inputs are unreliable.
4. **Simulation.** Explore hypothetical water movement and inundation. Prioritise river and surface water flooding, then groundwater and infrastructure-related flooding. Apply the [validation requirements](data.md#model-validation) before presenting predictions.

## Data priorities

Assess coverage, licensing, accuracy and acquisition cost for river levels and discharge, rainfall, weather forecasts, flood warnings, LiDAR, building footprints and heights, watercourses, defences, historical flood extents, reservoirs, soil moisture, land use and vegetation, and drainage infrastructure. Publish gaps and methodology alongside results.

The [release roadmap](roadmap.md) sets delivery order. Detailed implementation planning currently extends through v0.1 only.
