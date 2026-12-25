import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "connection-info",
		compatibilityDate: "2025-01-01",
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
			"info.brandon-harris.com",
		],
		env: {
			CONNECTION_RATE_LIMIT: bindings.rateLimit({
				namespace: "1001",
				simple: {
					limit: 30,
					period: 60,
				},
			}),
			ASSETS: bindings.assets(),
		},
	},
});
