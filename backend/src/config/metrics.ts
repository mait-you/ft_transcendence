import * as client from "@prometheus-io/client";

export const registry = new client.Registry();

client.collectDefaultMetrics({
	register: registry,
});

export const httpRequests = new client.Counter({
	name: "http_requests_total",
	help: "Total completed HTTP requests",
	labelNames: ["method", "route", "status_code"] as const,
	registers: [registry],
});

export const httpDuration = new client.Histogram({
	name: "http_request_duration_seconds",
	help: "HTTP request duration in seconds",
	labelNames: ["method", "route", "status_code"] as const,
	buckets: [0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5],
	registers: [registry],
});
