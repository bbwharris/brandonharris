import { defineWranglerConfig } from "wrangler/experimental-config";

export default defineWranglerConfig({
	uploadSourceMaps: true,
	build: {
		command: "npm run build",
	},
	assetsDirectory: "./ui/dist",
});
