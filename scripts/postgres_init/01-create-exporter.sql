-- This is a psql script that Initializes the `postgres_exporter` monitoring role for Prometheus Postgres Exporter

\getenv exporter_password POSTGRES_EXPORTER_PASSWORD

SELECT 'CREATE ROLE postgres_exporter LOGIN'
WHERE NOT EXISTS (
    SELECT 1
    FROM pg_roles
    WHERE rolname = 'postgres_exporter'
)
\gexec

ALTER ROLE postgres_exporter
WITH PASSWORD :'exporter_password';

GRANT pg_monitor TO postgres_exporter;