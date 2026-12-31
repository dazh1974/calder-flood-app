CREATE EXTENSION IF NOT EXISTS timescaledb;
CREATE EXTENSION IF NOT EXISTS postgis;

-- Health checks only need access to the system catalogue.
DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'calder_health') THEN
    CREATE ROLE calder_health LOGIN PASSWORD 'local-health';
  END IF;
END
$$;
