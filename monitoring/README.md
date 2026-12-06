# Monitoring — Prometheus & Grafana

## Overview

Eventra uses **Prometheus** (with **PostgreSQL Exporter** and **Blackbox Exporter**) to collect service availability and application metrics, and **Grafana** to visualize dashboards and evaluate alert rules.

The **Admin System Status** page (`/admin-dashboard/status`) combines real-time health checks with historical 30-day availability queried from Prometheus via `GET /api/admin/status` (ADMIN-only).

Monitoring services run internally on the Docker `app-network` with no published host ports.

## How Availability Is Measured

Prometheus scrapes every `15s` and stores TSDB data persistently in the `prometheus_data` Docker volume with `30d` time retention and `1GB` size retention (`monitoring/prometheus/prometheus.yml`).

| Service    | Prometheus Job | Metric                          | What It Measures                                                                                             |
| ---------- | -------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Backend    | `express`      | `up{job="express"}`             | Whether Prometheus successfully scrapes `backend:3000/metrics` (process scrape availability, not DB health). |
| PostgreSQL | `postgres`     | `pg_up{job="postgres"}`         | Whether `postgres-exporter` can connect to PostgreSQL (`1` = connected, `0` = unreachable).                  |
| Frontend   | `frontend`     | `probe_success{job="frontend"}` | Whether `blackbox-exporter` receives an HTTP 2xx response from `http://frontend:5173/`.                      |

> **Note:** For PostgreSQL, `pg_up` measures actual database connectivity rather than exporter liveness. If `postgres-exporter` itself is unavailable, no `pg_up` samples are recorded and availability is treated as unknown (`null`).

## PromQL Queries & 30-Day Uptime Calculation

All historical queries are fixed server-side in `backend/src/services/monitoringService.ts` (arbitrary PromQL is never accepted from API clients):

1. **Overall 30-day uptime** (instant query at `now`):

    ```promql
    avg_over_time(<metric>[30d]) * 100
    count_over_time(<metric>[30d])
    ```

    Calculated directly across all raw observed samples in `[now - 30d, now]`, not as an unweighted average of daily percentages.

2. **Past 29 completed UTC days** (range query with `step=86400` from `todayStartUTC - 28d` to `todayStartUTC`):

    ```promql
    avg_over_time(<metric>[1d]) * 100
    count_over_time(<metric>[1d])
    ```

    Each evaluation at midnight `T` covers the exact UTC day `(T - 24h, T]`, producing non-overlapping UTC calendar days (`YYYY-MM-DD`).

3. **Current UTC day (partial day)** (instant query at `now`, with `elapsed = now - todayStartUTC`):
    ```promql
    avg_over_time(<metric>[<elapsed>s]) * 100
    count_over_time(<metric>[<elapsed>s])
    ```
    Measures only samples from `00:00:00 UTC` today up to `now`.

## Missing Data & Incomplete Coverage

- **No fabrication:** Days or windows with zero observed samples return `uptime: null` (rendered in gray as "No monitoring data") and are never converted to `0%` or `100%`.
- **Rounding guard:** Any real downtime (even a single failed scrape) rounds strictly below `100%` (at most `99.99%`), and any real uptime rounds strictly above `0%` (at least `0.01%`), so `100%` (green) and `0%` (red) stay exact.
- **Coverage indicators:** Each service reports `observedDays`, `totalDays` (30), `coveragePercent`, `isComplete`, and per-day `isPartial` / `hasDataGap` flags (flagged when observed samples fall below 90% of expected `15s` scrapes). Partial histories are clearly labeled in the UI.
- **Graceful degradation:** If Prometheus is unreachable or times out (`3s`), live service checks and `/api/health` continue normally while historical fields return `null` with `prometheusAvailable: false`.

## Accessing Grafana

Start the stack from the repository root:

```bash
make
```

Grafana is served securely behind Nginx at:

- **https://localhost:8443/grafana/** (also linked from the Admin System Status page)

Log in with the credentials configured in `.env`:

- `GRAFANA_ADMIN_USER`
- `GRAFANA_ADMIN_PASSWORD`

Security notes:

- Anonymous access and public sign-up are disabled (`GF_AUTH_ANONYMOUS_ENABLED=false`, `GF_USERS_ALLOW_SIGN_UP=false`).
- Grafana uses its own built-in authentication, independent of Eventra's ADMIN JWT auth.
- Neither Grafana (`3000`), Prometheus (`9090`), PostgreSQL Exporter (`9187`), nor Blackbox Exporter (`9115`) publishes host ports, and Prometheus is not exposed through Nginx.

## Dashboards & Alert Rules

| Dashboard              | Purpose                                                                  |
| ---------------------- | ------------------------------------------------------------------------ |
| Application Monitoring | HTTP request rate, 5xx errors, latency, status codes, and Node.js memory |
| Infrastructure Health  | Backend availability, PostgreSQL availability, and database connections  |

| Alert               | Trigger                                              |
| ------------------- | ---------------------------------------------------- |
| `BackendDown`       | Express backend is unavailable                       |
| `PostgreSQLDown`    | PostgreSQL monitoring reports a failure              |
| `HighHTTPErrorRate` | HTTP 5xx error rate exceeds the configured threshold |

View alert states under **Grafana → Alerting → Alert rules**. Provisioned alerts route through the default notification policy (`monitoring/grafana/provisioning/alerting/policies.yml`) to the `Eventra Alerts` webhook contact point (`monitoring/grafana/provisioning/alerting/contact_points.yml`), which defaults to the internal Nginx sink (`http://nginx:8085/grafana-alerts`) or uses `GRAFANA_ALERT_WEBHOOK_URL` if configured in `.env`. Both `BackendDown` and `PostgreSQLDown` evaluate with `noDataState: Alerting`.

## Testing Service Downtime & Recovery

To verify real downtime and recovery locally without removing persistent volumes:

```bash
# 1. Stop a monitored service (e.g., frontend) for ~45 seconds (2–3 scrape intervals)
docker compose stop frontend

# 2. Observe probe_success{job="frontend"} drop to 0 and today's uptime drop below 100%
docker compose exec prometheus wget -q -O - \
  'http://localhost:9090/api/v1/query?query=probe_success%7Bjob%3D%22frontend%22%7D'

# 3. Restore the service
docker compose start frontend

# 4. Test Prometheus unavailability without breaking live health checks
docker compose stop prometheus
# GET /api/admin/status still returns live status with prometheusAvailable: false
docker compose start prometheus
```

## Configuration & Useful Commands

- `monitoring/prometheus/prometheus.yml` — Prometheus scrape jobs and TSDB retention (`30d` / `1GB`)
- `monitoring/blackbox/blackbox.yml` — Blackbox HTTP 2xx probe configuration
- `monitoring/grafana/dashboards/` — Provisioned dashboard definitions
- `monitoring/grafana/provisioning/` — Data source, dashboard, and alert provisioning
- `nginx/app.conf` — HTTPS reverse proxy for `/grafana/` (including WebSocket headers for Grafana Live)

```bash
# Validate Docker Compose and Nginx configuration
docker compose config --quiet
docker compose exec nginx nginx -t

# Check monitoring container health and verify no host ports are published
docker compose ps prometheus grafana postgres-exporter blackbox-exporter

# View Prometheus or Grafana logs
docker compose logs --tail=100 prometheus
docker compose logs --tail=100 grafana
```

Do not use `docker compose down -v` unless you intentionally want to delete persistent database and monitoring volumes (`postgres_data`, `prometheus_data`, `grafana_data`).
