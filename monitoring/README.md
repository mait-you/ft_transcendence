# Monitoring — Prometheus & Grafana

## Overview

Eventra uses **Prometheus** to collect metrics and **Grafana** to visualize them and monitor service failures.

All monitoring services run through Docker Compose.

## Access

Start the services from the project root:

```bash
make
```

Open Grafana at:

**http://localhost:3000**

Log in using the credentials configured in `.env`:

- `GRAFANA_ADMIN_USER`
- `GRAFANA_ADMIN_PASSWORD`

Grafana is intended for internal development and administrators only. Do not expose its port publicly.

## Dashboards

Grafana provides two dashboards:

| Dashboard              | Purpose                                                                  |
| ---------------------- | ------------------------------------------------------------------------ |
| Application Monitoring | HTTP request rate, 5xx errors, latency, status codes, and Node.js memory |
| Infrastructure Health  | Backend availability, PostgreSQL availability, and database connections  |

Metrics are collected automatically by Prometheus.

## Alert Rules

| Alert               | Trigger                                 |
| ------------------- | --------------------------------------- |
| `BackendDown`       | Express backend is unreachable          |
| `PostgreSQLDown`    | PostgreSQL monitoring reports a failure |
| `HighHTTPErrorRate` | HTTP 5xx error rate exceeds 5%          |

View their states under **Grafana → Alerting → Alert rules**.

## Useful Commands

```bash
# Check monitoring containers
docker compose ps grafana prometheus postgres-exporter

# View Grafana logs
docker compose logs --tail=100 grafana

# Recreate Grafana without deleting data
docker compose up -d --force-recreate grafana
```

## Configuration

Monitoring configurations are stored in:

- `monitoring/prometheus/prometheus.yml` — Prometheus scraping configuration
- `monitoring/grafana/dashboards/` — Dashboard JSON files
- `monitoring/grafana/provisioning/` — Grafana data source, dashboard, and alert configurations

Grafana data is persisted using the `grafana_data` Docker volume.

**Important:** Do not run `docker compose down -v` unless you intentionally want to remove persistent project data.
