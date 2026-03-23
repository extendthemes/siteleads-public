const fs = require('fs');
const path = require('path');
const prettier = require('prettier/standalone');
const prettierPHPPlugin = require('@prettier/plugin-php/standalone');
const json2php = require('json2php');
const { isString, get, camelCase } = require('lodash');
const RemoveEmptyScriptsPlugin = require('webpack-remove-empty-scripts');
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin');
const projectEnv = require('./env');

const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const convertJSONtoPHPArray = async (json) => {
	const content = json2php(JSON.parse(JSON.stringify(json)));

	return prettier.format(
		`<?php\n\n/** SiteLeads - automatically generated file **/\n\nreturn ${content};`,
		{
			plugins: [prettierPHPPlugin],
			phpVersion: '5.6',
			singleQuote: true,
			parser: 'php',
			printWidth: 80, // make print width small to force multi-lines
		}
	);
};
let ignoreWarnings = get(defaultConfig, 'ignoreWarnings', []);
const extraIgnoreWarnings = [
	{
		message: /only default export is available soon/,
	},
];
ignoreWarnings = ignoreWarnings.concat(extraIgnoreWarnings);

module.exports = (defaultEntries) => {
	const entries = {};

	Object.entries(defaultEntries).forEach(([key, value]) => {
		let newKey = key;

		if (isString(key)) {
			if (value.endsWith('.scss')) {
				newKey = `${key}/style`;
			} else {
				newKey = `${key}/index`;
			}
		}

		const libPath = key.split('/').map((part) => camelCase(part));

		entries[newKey] = {
			import: value,
			library: {
				name: ['siteLeads', ...libPath],
				type: 'window',
			},
		};
	});

	return (argv) => {
		const { WEBPACK_WATCH } = argv;

		return {
			...defaultConfig,
			// Override devtool for better React debugging
			entry: entries,
			output: {
				...defaultConfig.output,
				devtoolNamespace: 'siteLeads',
				library: ['siteLeads', '[name]'],
				libraryTarget: 'this',
			},
			plugins: [
				...defaultConfig.plugins,
				new RemoveEmptyScriptsPlugin(),
				{
					apply(compiler) {
						compiler.hooks.afterEmit.tapAsync(
							'done',
							async (params, callback) => {
								console.log('Generating assets-manifest.php');
								fs.writeFileSync(
									'build/assets-manifest.php',
									await convertJSONtoPHPArray(
										Object.keys(defaultEntries)
									)
								);

								callback();
							}
						);
					},
				},
			],

			module: {
				...(defaultConfig?.module || {}),
				rules: [
					...(defaultConfig?.module?.rules || []),
					{
						test: /\.(js|jsx|ts|tsx|css|scss)$/,
						exclude: /node_modules/,
						use: [
							{
								loader: path.resolve(
									__dirname,
									'./webpack-conditional-loader.js'
								),
								options: {
									...projectEnv,
								},
							},
						],
					},
				],
			},

			resolve: {
				...defaultConfig.resolve,
				plugins: [
					...(defaultConfig.resolve.plugins || []),
					new TsconfigPathsPlugin({
						extensions: ['.ts', '.tsx', '.js', '.jsx'],
					}),
				],
			},
			ignoreWarnings,
			stats: WEBPACK_WATCH ? 'minimal' : undefined,
		};
	};
};
