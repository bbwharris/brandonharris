import { bindings, defineConfig, exports } from "cf/config";

export default defineConfig({
	worker: {
		name: "incident-simulator",
		compatibilityDate: "2026-12-08",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "src/index.ts",
		workersDev: true,
		previewUrls: false,
		observability: {
			enabled: true,
		},
		assets: {
			htmlHandling: "none",
			notFoundHandling: "none",
			runWorkerFirst: true,
		},
		domains: [
			"agents.brandon-harris.com",
		],
		env: {
			ENVIRONMENT: bindings.text("production"),
			IncidentAgent: bindings.durableObject({
				worker: "incident-simulator",
				exportName: "IncidentAgent",
			}),
			AI: bindings.ai({}),
			INCIDENT_RATE_LIMIT: bindings.rateLimit({
				namespace: "1002",
				simple: {
					limit: 60,
					period: 60,
				},
			}),
			ASSETS: bindings.assets(),
		},
		exports: {
			IncidentAgent: exports.durableObject({
				storage: "sqlite",
			}),
		},
	},
});
