import sharp from 'sharp';
import type { Plugin } from 'vite';

const QUERY = '?responsive';
const STEPS = [480, 768, 1080, 1366, 1600, 2048, 2560];
const GRAPHIC = /\.webp$/i;
const THUMBNAIL = /\/thumbnail\.jpg$/;
const MIN_WIDTH = 1400;
const THUMBNAIL_WIDTH = 1024;
const THUMBNAIL_RATIO = 1024 / 601;
const RATIO_TOLERANCE = 0.01;

export function responsiveImages(): Plugin {
	let root = '';
	const warned = new Set<string>();
	const warn = (context: { warn: (message: string) => void }, file: string, message: string) => {
		if (warned.has(file)) return;
		warned.add(file);
		context.warn(message);
	};

	return {
		name: 'responsive-images',
		enforce: 'pre',
		configResolved(config) {
			root = config.root;
		},
		async resolveId(id, importer) {
			if (!id.endsWith(QUERY)) return;
			const resolved = await this.resolve(id.slice(0, -QUERY.length), importer, { skipSelf: true });
			return resolved && resolved.id + QUERY;
		},
		async load(id) {
			if (!id.endsWith(QUERY)) return;
			const file = id.slice(0, -QUERY.length);
			const { width, height } = await sharp(file).metadata();
			const name = file.startsWith(`${root}/`) ? file.slice(root.length + 1) : file;

			if (THUMBNAIL.test(file)) {
				if (width < THUMBNAIL_WIDTH) warn(this, file, `thumbnail ${name} is smaller than ${THUMBNAIL_WIDTH}px min width`);
				else if (Math.abs(width / height - THUMBNAIL_RATIO) > RATIO_TOLERANCE) warn(this, file, `thumbnail ${name} is not 1024:601`);
			} else if (width < MIN_WIDTH) {
				warn(this, file, `image ${name} is smaller than ${MIN_WIDTH}px min width`);
			}

			const graphic = GRAPHIC.test(file);
			const size = graphic ? (await sharp(file).webp({ lossless: true }).toBuffer()).length : 0;
			const steps = [];
			for (const step of STEPS.filter((step) => step < width)) {
				if (graphic) {
					const resized = await sharp(file).resize(step).webp({ lossless: true }).toBuffer();
					if (resized.length >= size) continue;
				}
				steps.push(step);
			}
			const format = graphic ? 'webp&lossless' : 'webp';
			return [
				`import src from ${JSON.stringify(file)};`,
				steps.length
					? `import smaller from ${JSON.stringify(`${file}?w=${steps.join(';')}&format=${format}&as=srcset`)};`
					: `const smaller = '';`,
				`const srcset = [smaller, src + ' ${width}w'].filter(Boolean).join(', ');`,
				`export default { src, srcset, width: ${width}, height: ${height} };`
			].join('\n');
		}
	};
}
