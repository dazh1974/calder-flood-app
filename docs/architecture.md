# Target architecture

The first local release exercises a single observation path. Later releases add workers and views as the [roadmap](roadmap.md) requires them.

## Observation path

1. An ingestion worker discovers the provider station and measured series. It retrieves observations incrementally, preserves original values and applies the [data conventions](data.md). Keep provider adapters behind domain interfaces.
2. PostgreSQL holds station metadata and time series. PostGIS supports spatial queries and TimescaleDB supports historical analysis. Use Drizzle for database access and migrations, including explicit extension setup. Check hosting compatibility and available TimescaleDB features before deployment.
3. A NestJS API using the Fastify adapter exposes versioned, validated station and observation contracts. Keep database records private to the persistence layer. Use Zod at TypeScript boundaries and test shared contracts against Python consumers.
4. The React client uses TanStack Query for server data and Zustand for shared client state. A selected station and time window drive the map, ECharts graph and accessible table together. Keep station-relative readings separate from terrain elevations.

## Repository boundaries

Use pnpm workspaces and Turborepo for the modular monolith. Introduce directories as needed.

| Planned path | Responsibility |
| --- | --- |
| apps/web | React, Vite, TypeScript, React Router, Tailwind CSS and shadcn/ui |
| apps/api | NestJS modules, controllers and providers with the Fastify adapter |
| workers | Independently executable ingestion, geospatial, forecasting and simulation jobs |
| packages | Contracts, domain logic, database, geospatial utilities and shared configuration |
| infrastructure | Terraform definitions and environment configuration |

Follow Bulletproof React. Compose features in the application layer, colocate hooks, schemas and tests with features, and enforce one-way dependencies with ESLint. Use route-level lazy loading, central API and error handling, Storybook, Vitest and Playwright. Manage scientific Python environments with uv.

## Map and offline delivery

Keep camera position, layer choices, selection and playback time independent of renderers. MapLibre GL JS handles 2D and CesiumJS handles 3D. Use WebGL, Turf.js for client spatial calculations and Three.js for bespoke effects where needed. Stream PMTiles and 3D Tiles. Keep visual geometry separate from hydraulic inputs so rendering fidelity can evolve independently.

Use Vite PWA for installation and offline support, IndexedDB for local data and preferences, and Cache Storage for assets. Preserve provenance, quality and observation time across cache boundaries.

## Operations

Use Docker Compose and Azurite locally. Keep expensive development jobs local. Target Azure production at £10–£30 per month initially, subject to cost verification and separate manager approval. Defer permanent staging and additional databases until justified.

Use Azure Blob containers for raw-data, terrain, map-tiles, 3d-tiles, imagery, flood-extents, simulations, historical-data and metadata. Permit direct delivery only for suitable public assets. Keep restricted sources private and apply lifecycle policies. Allow future CDN delivery.

See [engineering standards](engineering.md) for GitHub Actions checks, security, observability and recovery. Terraform uses reusable modules and remote state. Plan Azure OIDC authentication, migration validation, image builds and rollback before enabling deployment.

## Decisions

- [0001 Modular monolith and workers](adr/0001-modular-monolith.md)
- [0002 TypeScript and Python](adr/0002-typescript-and-python.md)
- [0003 Bulletproof React](adr/0003-bulletproof-react.md)
- [0004 Rendering and simulation](adr/0004-rendering-and-simulation.md)
- [0005 PostgreSQL extensions](adr/0005-spatial-and-time-series-data.md)
- [0006 Azure Blob Storage](adr/0006-azure-blob-storage.md)
- [0007 Azure deployment](adr/0007-azure-deployment.md)
- [0008 NestJS, Fastify and Drizzle](adr/0008-api-framework.md)
