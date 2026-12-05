import type { DailyUptimeEntry, MonitoringCoverage } from "../types/health.types.js";

const PROMETHEUS_URL = (process.env.PROMETHEUS_URL || "http://prometheus:9090").replace(/\/+$/, "");
const TIMEOUT_MS = 3000;
const DAYS = 30;
const DAY_SEC = 86400;
const SCRAPE_SEC = 15;
const DAY_SAMPLES = DAY_SEC / SCRAPE_SEC;
const FULL_SAMPLES = DAYS * DAY_SAMPLES;
const MIN_COVERAGE = 0.9;

const METRICS = {
	backend: 'up{job="express"}',
	frontend: 'probe_success{job="frontend"}',
	postgresql: 'pg_up{job="postgres"}',
} as const;

export interface ServiceMonitoringData {
	uptime30d: number | null;
	dailyHistory: DailyUptimeEntry[];
	coverage: MonitoringCoverage;
}

const utcDayStart = (d: Date) =>
	Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) / 1000;

const toUtcDate = (sec: number) => new Date(sec * 1000).toISOString().slice(0, 10);

function roundUptime(raw: number): number {
	const v = Math.max(0, Math.min(100, raw));
	const rounded = Math.round(v * 100) / 100;
	if (v > 0 && rounded === 0) {
		return 0.01;
	}
	if (v < 100 && rounded === 100) {
		return 99.99;
	}
	return rounded;
}

export function createEmptyMonitoring(
	now = new Date(),
	prometheusAvailable = false,
): ServiceMonitoringData {
	const today = utcDayStart(now);
	return {
		uptime30d: null,
		dailyHistory: Array.from({ length: DAYS }, (_, i) => ({
			date: toUtcDate(today - (DAYS - 1 - i) * DAY_SEC),
			uptime: null,
			isPartial: i === DAYS - 1,
			hasDataGap: false,
		})),
		coverage: {
			observedDays: 0,
			totalDays: DAYS,
			coveragePercent: 0,
			isComplete: false,
			prometheusAvailable,
		},
	};
}

interface PrometheusSeries {
	value?: [number, string];
	values?: Array<[number, string]>;
}

async function promFetch(
	endpoint: string,
	params: Record<string, string>,
): Promise<PrometheusSeries | undefined> {
	const res = await fetch(`${PROMETHEUS_URL}/api/v1/${endpoint}?${new URLSearchParams(params)}`, {
		signal: AbortSignal.timeout(TIMEOUT_MS),
	});
	if (!res.ok) {
		throw new Error(`Prometheus HTTP ${res.status}`);
	}
	const body = (await res.json()) as { status: string; data?: { result?: PrometheusSeries[] } };
	if (body.status !== "success") {
		throw new Error("Prometheus query failed");
	}
	return body.data?.result?.[0];
}

async function queryInstant(query: string, time: number): Promise<number | null> {
	const first = await promFetch("query", { query, time: String(time) });
	const val = Number(first?.value?.[1]);
	return Number.isFinite(val) ? val : null;
}

async function queryDailyRange(
	query: string,
	start: number,
	end: number,
): Promise<Map<number, number>> {
	const first = await promFetch("query_range", {
		query,
		start: String(start),
		end: String(end),
		step: String(DAY_SEC),
	});
	const map = new Map<number, number>();
	for (const [ts, raw] of first?.values ?? []) {
		const val = Number(raw);
		if (Number.isFinite(val)) {
			map.set(ts, val);
		}
	}
	return map;
}

async function fetchServiceMonitoring(metric: string, now: Date): Promise<ServiceMonitoringData> {
	const nowSec = Math.floor(now.getTime() / 1000);
	const today = utcDayStart(now);
	const elapsed = Math.max(0, nowSec - today);
	const rangeStart = today - (DAYS - 2) * DAY_SEC;

	try {
		const [raw30d, count30d, pastUptime, pastCounts, todayRaw, todayCount] = await Promise.all([
			queryInstant(`avg_over_time(${metric}[30d]) * 100`, nowSec),
			queryInstant(`count_over_time(${metric}[30d])`, nowSec),
			queryDailyRange(`avg_over_time(${metric}[1d]) * 100`, rangeStart, today),
			queryDailyRange(`count_over_time(${metric}[1d])`, rangeStart, today),
			elapsed > 0
				? queryInstant(`avg_over_time(${metric}[${elapsed}s]) * 100`, nowSec)
				: null,
			elapsed > 0 ? queryInstant(`count_over_time(${metric}[${elapsed}s])`, nowSec) : null,
		]);

		const dailyHistory: DailyUptimeEntry[] = [];
		for (let offset = DAYS - 1; offset >= 1; offset -= 1) {
			const dayStart = today - offset * DAY_SEC;
			const dayEnd = dayStart + DAY_SEC;
			const raw = pastUptime.get(dayEnd) ?? null;
			const count = pastCounts.get(dayEnd) ?? 0;
			const ok = raw !== null && count > 0;
			dailyHistory.push({
				date: toUtcDate(dayStart),
				uptime: ok ? roundUptime(raw) : null,
				isPartial: false,
				hasDataGap: ok && count < DAY_SAMPLES * MIN_COVERAGE,
			});
		}

		const tCount = todayCount ?? 0;
		const hasToday = todayRaw !== null && tCount > 0;
		const expectedToday = Math.max(1, Math.floor(elapsed / SCRAPE_SEC));
		dailyHistory.push({
			date: toUtcDate(today),
			uptime: hasToday ? roundUptime(todayRaw) : null,
			isPartial: true,
			hasDataGap: hasToday && elapsed >= 300 && tCount < expectedToday * MIN_COVERAGE,
		});

		const observedDays = dailyHistory.filter((d) => d.uptime !== null).length;
		const totalSamples = count30d ?? 0;
		const coveragePercent = Math.min(
			100,
			Math.round((totalSamples / FULL_SAMPLES) * 10000) / 100,
		);
		const isComplete =
			observedDays === DAYS &&
			coveragePercent >= MIN_COVERAGE * 100 &&
			!dailyHistory.some((d) => d.hasDataGap);

		return {
			uptime30d: raw30d !== null && totalSamples > 0 ? roundUptime(raw30d) : null,
			dailyHistory,
			coverage: {
				observedDays,
				totalDays: DAYS,
				coveragePercent,
				isComplete,
				prometheusAvailable: true,
			},
		};
	} catch (error) {
		console.error(`Prometheus monitoring query failed for ${metric}:`, error);
		return createEmptyMonitoring(now, false);
	}
}

export async function fetchAllServicesMonitoring(now = new Date()) {
	const [backend, frontend, postgresql] = await Promise.all([
		fetchServiceMonitoring(METRICS.backend, now),
		fetchServiceMonitoring(METRICS.frontend, now),
		fetchServiceMonitoring(METRICS.postgresql, now),
	]);
	return { backend, frontend, postgresql };
}
