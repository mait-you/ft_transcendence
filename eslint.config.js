import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";
import { defineConfig, globalIgnores } from "eslint/config";

const frontendTsFiles = "frontend/**/*.{ts,tsx}";
const backendTsFiles = "backend/**/*.{ts,tsx}";

const airbnbRules = {
	eqeqeq: ["error", "always"], // Requires strict equality
	curly: ["error", "all"], // Requires braces for control-flow statements
	"no-var": "error", // Disallows var
	"prefer-const": "error", // Requires const when a variable is never reassigned.
	"prefer-template": "error", // Prefers template literals instead of string concatenation.
	"object-shorthand": "error", // name: name, => name
};

export default defineConfig([
	globalIgnores(["**/node_modules/**", "**/dist/**", "**/build/**", "**/coverage/**"]),

	{
		files: [frontendTsFiles, backendTsFiles],
		extends: [js.configs.recommended, tseslint.configs.recommended],
	},
	{
		files: ["frontend/src/**/*.{ts,tsx}"],
		extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
		languageOptions: {
			globals: globals.browser,
		},
	},
	{
		files: ["frontend/vite.config.ts", backendTsFiles],
		languageOptions: {
			globals: globals.node,
		},
	},

	prettier,

	{
		files: [frontendTsFiles, backendTsFiles],
		rules: airbnbRules,
	},
]);
