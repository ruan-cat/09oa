// @ts-check
import antfu from "@antfu/eslint-config";
import eslintConfigPrettier from "eslint-config-prettier";

export default antfu(
	{
		// 统一由 Oxfmt 排版，ESLint 保留代码检查。
		stylistic: false,

		// TypeScript and Vue are auto-detected, you can also explicitly enable them:
		/**
		 * @see https://stackoverflow.com/questions/65137939/typescript-eslint-throws-cannot-read-file-tsconfig-json-in-every-project-i-s
		 */
		typescript: {
			tsconfigPath: "./tsconfig.json",
			parserOptions: {
				project: "tsconfig.json",
				sourceType: "module",
				tsconfigRootDir: import.meta.dirname,
			},
		},

		vue: true,

		javascript: {
			/**
			 * @see https://eslint.org/docs/latest/use/configure/migration-guide#importing-plugins-and-custom-parsers
			 */
			overrides: {
				"jsdoc/require-description": "error",
				"jsdoc/check-values": "error",
			},
		},

		// Disable jsonc and yaml support
		jsonc: false,
		yaml: false,

		// `.eslintignore` is no longer supported in Flat config, use `ignores` instead
		ignores: [
			"**/fixtures",
			// ...globs
		],

		// CSS / HTML / Markdown 排版交给 Oxfmt 与 rumdl，避免 ESLint 再走 Prettier。
		formatters: false,
	},

	{
		rules: {
			"no-console": "off",
			// 设置为总是警告
			// "style/semi": ["warn", "always"],
		},
	},

	eslintConfigPrettier,
);
