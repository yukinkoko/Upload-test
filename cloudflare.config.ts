// Cloudflare config (cf CLI). Deploy with: npm run deploy
// The static site lives in dog-3d/ and is passed to `cf deploy` as a prebuilt assets directory.
import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "wan-dance",
		compatibilityDate: "2025-12-01",
		assets: {
			notFoundHandling: "single-page-application",
		},
		// www.yukinkoko.com is redirected to the root domain by a zone redirect rule
		domains: ["yukinkoko.com", "www.yukinkoko.com"],
	},
});
