# Calder Flood App roadmap

The public monitoring MVP covers the entire Upper Calder Valley catchment draining to Luddenden Foot. Each release builds on the preceding ones. Apply the [engineering standards](engineering.md), including accessibility, from the first slice.

## Monitoring MVP

| Release | Acceptance criteria |
| --- | --- |
| v0.1 | From a local monorepo checkout, start the development stack, ingest observed river levels from the [River Calder at Todmorden](https://check-for-flooding.service.gov.uk/station/8205) and persist them in PostgreSQL. Select the station on a 2D map and verify that its graph matches the readings returned by the API. Automate the workflow test with reproducible data. |
| v0.2 | Explore real Upper Calder Valley terrain and building geometry in 3D. Switch between 2D and 3D and verify that location and station selection persist. Measure performance on mobile devices. |
| v0.3 | Navigate the whole catchment, select river monitoring stations, inspect readings and distinguish current, delayed, stale and unavailable data. |
| v0.4 | View rainfall observations and official flood alerts and warnings, configure layers and explore historical observations on a shared timeline. |
| v0.5 | Save and revisit locations, install the PWA and reopen downloaded content offline with visible timestamps and connection status. Audit the main journeys for accessibility. |
| v1.0 | Complete the monitoring journeys on the public deployment on mobile and desktop, including both map views and accessible alternatives. |

## After the MVP

| Release | Acceptance criteria |
| --- | --- |
| v1.1 | Configure a threshold and verify that a crossing triggers a notification distinguishable from an official warning. |
| v1.2 | Replay a documented historical flood in both views, inspect its sources and return to live monitoring. |
| v2.0 | Compare an app-generated forecast with subsequent observations and distinguish it from official forecasts. |
| v3.0 | Run a hypothetical hydraulic simulation, inspect inundation in both views and identify its assumptions, uncertainty and limitations. |
