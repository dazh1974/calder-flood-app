# Organise the API with NestJS, Fastify and Drizzle

Use NestJS feature modules within the [modular monolith](0001-modular-monolith.md). The root module composes features. Controllers handle HTTP contracts and delegate database access to injected providers. Keep providers private unless another module needs their public interface.

Use the NestJS Fastify adapter for HTTP. Retain Drizzle and node-postgres for typed queries and direct access to PostgreSQL features such as PostGIS and TimescaleDB. The provider that creates a connection pool closes it on application shutdown.

NestJS adds dependencies and decorator configuration. In return, features share a consistent structure and tests can replace providers while exercising real HTTP routes. Use explicit injection tokens so development, tests and compiled builds work without emitted decorator metadata.
