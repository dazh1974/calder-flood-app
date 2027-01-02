# Start with local development and Azure production

Target £10–£30 per month initially by running expensive geospatial processing and simulations locally during development and deferring a permanent staging environment. Use Docker Compose locally and provision Azure production with reusable Terraform modules, separate environment configuration and remote state. Keep workloads portable through containers.

GitHub Actions validates formatting, types, architecture boundaries, tests, dependencies, security, migrations, container builds and infrastructure before automated deployment. Use OIDC for Azure authentication and provide a rollback path. Add preview deployments where affordable.
