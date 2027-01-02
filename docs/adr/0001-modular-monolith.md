# Keep a modular monolith and run heavy jobs separately

Use a pnpm and Turborepo monorepo with a modular Fastify API and independently executable ingestion, geospatial, forecasting and simulation workers. This keeps deployment manageable while allowing compute-intensive jobs to scale separately from interactive requests. Enforce module boundaries automatically so extracting a service remains possible.

[ADR 0008](0008-api-framework.md) specifies how NestJS organises the API and uses Fastify for HTTP.
