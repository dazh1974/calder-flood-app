# Calder Flood App

Explore how river levels, rainfall and flooding change across the Upper Calder Valley, from the headwaters to Luddenden Foot.

**Project status — design and planning.** This repository contains the agreed specifications. The app, development stack and deployment workflows have yet to be built.

## Start here

The first milestone follows one reading from the [River Calder at Todmorden](https://check-for-flooding.service.gov.uk/station/8205) to a selectable 2D map station and an accessible history chart. See the [roadmap](docs/roadmap.md) and [GitHub milestones](https://github.com/dazh1974/calder-flood-app/milestones).

| Question | Guide |
| --- | --- |
| Who is this for and what will it do? | [Product](docs/product.md) · [Glossary](GLOSSARY.md) |
| How should the interface behave? | [Design](docs/design.md) |
| How do readings and terrain reach the map? | [Data](docs/data.md) · [Architecture and decisions](docs/architecture.md) |
| How do we deliver changes? | [Engineering](docs/engineering.md) · [Issue workflow](docs/agents/issue-tracker.md) |

## Development

The planned local stack uses pnpm, TypeScript, Python with uv, Docker Compose and Azurite. The first setup issue will provide tested startup and verification commands. No cloud resources are required for the local milestone.

Agents must follow the [manager approval rules](AGENTS.md) before doing any work. An open issue, an assignment or a cleared dependency grants no authority to start.
