import { defineConfig } from "i18next-cli";

export default defineConfig({
	locales: ["en", "fr", "ar"],
	extract: {
		input: "src/**/*.{js,jsx,mjs,ts,tsx}",
		output: "src/i18n/locales/{{language}}.json",
		defaultNS: false,
	},
});
