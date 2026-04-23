'use strict';

const fs = require('fs/promises');
const path = require('path');
const { build } = require('esbuild');

const projectRoot = __dirname;
const outdir = path.join(projectRoot, 'dist-esbuild');
const entryPoint = path.join(projectRoot, 'src/index.tsx');
const publicIndexPath = path.join(projectRoot, 'public/index.html');

const nodeEnv = process.env.NODE_ENV || 'production';
const isProd = nodeEnv === 'production';

const svgReactComponentPlugin = {
	name: 'svg-react-component',
	setup(esbuild) {
		esbuild.onResolve({ filter: /\.svg$/ }, (args) => {
			if (args.kind !== 'import-statement') {
				return null;
			}

			return {
				path: path.resolve(args.resolveDir, args.path),
				namespace: 'svg-react-component',
			};
		});

		esbuild.onLoad(
			{ filter: /\.svg$/, namespace: 'svg-react-component' },
			async (args) => {
				const svgContent = await fs.readFile(args.path);
				const svgDataUrl = `data:image/svg+xml;base64,${svgContent.toString(
					'base64'
				)}`;

				return {
					loader: 'js',
					resolveDir: path.dirname(args.path),
					contents: `
import * as React from 'react';

const src = ${JSON.stringify(svgDataUrl)};

export default src;

export const ReactComponent = React.forwardRef(function SvgComponent(props, ref) {
	return React.createElement('img', { ...props, ref, src });
});
`,
				};
			}
		);
	},
};

const injectAssetsIntoHtml = (templateHtml, jsPath, cssPath) => {
	const parts = [];

	if (cssPath) {
		parts.push(`<link rel="stylesheet" href="./${cssPath}">`);
	}

	if (jsPath) {
		parts.push(`<script src="./${jsPath}" defer></script>`);
	}

	if (!parts.length) {
		return templateHtml;
	}

	return templateHtml.replace('</body>', `    ${parts.join('\n    ')}\n</body>`);
};

const getEntryAssets = (metafile) => {
	const outputs = metafile.outputs;
	let entryJs;
	let entryCss;

	for (const [outputPath, info] of Object.entries(outputs)) {
		if (!info.entryPoint) {
			continue;
		}

		const normalizedEntry = path.resolve(projectRoot, info.entryPoint);
		if (normalizedEntry === entryPoint) {
			entryJs = path
				.relative(outdir, path.resolve(projectRoot, outputPath))
				.split(path.sep)
				.join('/');

			if (info.cssBundle) {
				entryCss = path
					.relative(outdir, path.resolve(projectRoot, info.cssBundle))
					.split(path.sep)
					.join('/');
			}
			break;
		}
	}

	return { entryJs, entryCss };
};

const run = async () => {
	await fs.rm(outdir, { recursive: true, force: true });
	await fs.mkdir(outdir, { recursive: true });

	const result = await build({
		entryPoints: [entryPoint],
		bundle: true,
		outdir,
		entryNames: 'static/scripts/[name]-[hash]',
		assetNames: 'static/assets/[name]-[hash]',
		chunkNames: 'static/chunks/[name]-[hash]',
		format: 'esm',
		splitting: true,
		target: ['es2018'],
		jsx: 'automatic',
		sourcemap: !isProd,
		minify: isProd,
		metafile: true,
		loader: {
			'.css': 'css',
			'.module.css': 'local-css',
			'.png': 'file',
			'.jpg': 'file',
			'.jpeg': 'file',
			'.webp': 'file',
			'.gif': 'file',
			'.ico': 'file',
			'.woff': 'file',
			'.woff2': 'file',
			'.ttf': 'file',
			'.eot': 'file',
			'.svg': 'file',
		},
		plugins: [svgReactComponentPlugin],
		define: {
			'process.env.NODE_ENV': JSON.stringify(nodeEnv),
		},
		logLevel: 'info',
	});

	const htmlTemplate = await fs.readFile(publicIndexPath, 'utf-8');
	const { entryJs, entryCss } = getEntryAssets(result.metafile);
	const htmlWithAssets = injectAssetsIntoHtml(htmlTemplate, entryJs, entryCss);
	await fs.writeFile(path.join(outdir, 'index.html'), htmlWithAssets, 'utf-8');

	console.log(`esbuild bundle created in ${outdir}`);
};

run().catch((error) => {
	console.error(error);
	process.exit(1);
});
