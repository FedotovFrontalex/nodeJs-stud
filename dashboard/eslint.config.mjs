import globals from 'globals';
import pluginJs from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettierPlugin from 'eslint-plugin-prettier';
import eslintConfigPrettier from 'eslint-config-prettier';

/** @type {import('eslint').Linter.Config[]} */
export default tseslint.config(
	{
		plugins: {
			'@typescript-eslint': tseslint.plugin,
			prettier: prettierPlugin,
		},
	},
	{
		ignores: [
			'dist',
			'node_modules',
			'scripts',
			'eslint.config.mjs',
			'prisma.config.ts',
			'.agents',
			'.claude',
			'.cursor',
			'.devin',
			'migrations',
			'src/prisma/contract.d.ts',
			'types',
			'jest.config.ts',
		],
	},
	pluginJs.configs.recommended,
	...tseslint.configs.recommended,
	{
		languageOptions: {
			globals: {
				...globals.node,
			},
			parserOptions: {
				project: ['tsconfig.json'],
			},
		},
	},
	{
		files: ['**/*.{ts,tsx}'],
		rules: {
			...prettierPlugin.configs.recommended.rules,
			...eslintConfigPrettier.rules,
			'@typescript-eslint/ban-types': 'off',
			'@typescript-eslint/no-unused-vars': [
				'warn',
				{
					argsIgnorePattern: '^_',
					varsIgnorePattern: '^_',
				},
			],
			'@typescript-eslint/no-explicit-any': 'error',
			'@typescript-eslint/explicit-function-return-type': ['error'],
			'prettier/prettier': [
				'error',
				{
					singleQuote: true,
					useTabs: true,
					semi: true,
					trailingComma: 'all',
					bracketSpacing: true,
					printWidth: 100,
					endOfLine: 'auto',
				},
			],
		},
	},
);
