// Regenerates every brand asset from the logo paths in src/components/logo-paths.ts:
// favicon.ico, icon.svg, app/manifest icons and the logo files in public/brand.
// Run with: bun scripts/generate-icons.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const source = readFileSync(new URL('../src/components/logo-paths.ts', import.meta.url), 'utf8');

/** Reads `export const <name>ViewBox` and `<name>Paths` from logo-paths.ts. */
function read(name) {
	const vb = source.match(new RegExp(`export const ${name}ViewBox = '([^']+)'`))[1].split(' ').map(Number);
	const start = source.indexOf(`export const ${name}Paths`);
	const block = source.slice(start, source.indexOf('];', start));
	const paths = [...block.matchAll(/d: '([^']+)',?(\s*accent: true)?/g)].map((m) => ({ d: m[1], accent: !!m[2] }));
	if (!paths.length) throw new Error(`no paths for ${name}`);
	return { vb, paths };
}

const mark = read('mark');
const word = read('wordmark');
const ACCENT = source.match(/logoAccent = '([^']+)'/)[1];
const DARK = { bg: '#0A0A0A', fg: '#EDEDED' };
const LIGHT = { bg: '#FAFAFA', fg: '#171717' };

const body = ({ paths }, fg) => paths.map((p) => `<path fill="${p.accent ? ACCENT : fg}" d="${p.d}"/>`).join('');

/** A logo centred on a w×h canvas, filling at most `fit` of it. */
function canvas(logo, w, h, { bg, fg }, { fit = 0.64, radius = 0 } = {}) {
	const [x, y, vw, vh] = logo.vb;
	const scale = Math.min((w * fit) / vw, (h * fit) / vh);
	const tx = (w - vw * scale) / 2 - x * scale;
	const ty = (h - vh * scale) / 2 - y * scale;
	const rect = bg ? `<rect width="${w}" height="${h}" rx="${radius}" fill="${bg}"/>` : '';
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${rect}<g transform="translate(${tx} ${ty}) scale(${scale})">${body(logo, fg)}</g></svg>`;
}

const raster = (svg) => sharp(Buffer.from(svg));
const png = (svg) => raster(svg).png({ compressionLevel: 9 }).toBuffer();
const jpg = (svg) => raster(svg).jpeg({ quality: 90, mozjpeg: true }).toBuffer();

// App and manifest icons (the mark on a dark tile).
mkdirSync('public/icons', { recursive: true });
const icons = {
	'public/icons/icon-192.png': canvas(mark, 192, 192, DARK, { fit: 0.62, radius: 42 }),
	'public/icons/icon-512.png': canvas(mark, 512, 512, DARK, { fit: 0.62, radius: 112 }),
	'public/icons/icon-maskable-512.png': canvas(mark, 512, 512, DARK, { fit: 0.46 }),
	'public/icons/apple-touch-icon.png': canvas(mark, 180, 180, DARK, { fit: 0.62 }),
};
for (const [file, svg] of Object.entries(icons)) writeFileSync(file, await png(svg));

// favicon.ico with 16, 32 and 48px PNG frames.
const sizes = [16, 32, 48];
const frames = await Promise.all(sizes.map((s) => png(canvas(mark, s, s, DARK, { fit: 0.82, radius: s * 0.2 }))));
const header = Buffer.alloc(6 + 16 * frames.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(frames.length, 4);
let offset = header.length;
frames.forEach((data, i) => {
	const e = 6 + i * 16;
	header.writeUInt8(sizes[i], e);
	header.writeUInt8(sizes[i], e + 1);
	header.writeUInt16LE(1, e + 4);
	header.writeUInt16LE(32, e + 6);
	header.writeUInt32LE(data.length, e + 8);
	header.writeUInt32LE(offset, e + 12);
	offset += data.length;
});
writeFileSync('public/favicon.ico', Buffer.concat([header, ...frames]));

// Scalable favicon that follows the browser's colour scheme.
const [mx, my, mw, mh] = mark.vb;
const side = Math.max(mw, mh) * 1.1;
writeFileSync(
	'public/icon.svg',
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${mx - (side - mw) / 2} ${my - (side - mh) / 2} ${side} ${side}"><style>path{fill:${LIGHT.fg}}path.a{fill:${ACCENT}}@media(prefers-color-scheme:dark){path{fill:${DARK.fg}}path.a{fill:${ACCENT}}}</style>${mark.paths
		.map((p) => `<path${p.accent ? ' class="a"' : ''} d="${p.d}"/>`)
		.join('')}</svg>\n`,
);

// Logo files: SVG (currentColor and fixed colours), PNG and JPG on dark and light.
mkdirSync('public/brand', { recursive: true });
const svgFile = (logo, fg, title) =>
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${logo.vb.join(' ')}"><title>${title}</title>${body(logo, fg)}</svg>\n`;
for (const [name, logo, title] of [
	['jo-mark', mark, 'JO.'],
	['jonathas-oliveira', word, 'Jonathas Oliveira'],
]) {
	writeFileSync(`public/brand/${name}.svg`, svgFile(logo, 'currentColor', title));
	for (const [theme, colors] of [
		['dark', DARK],
		['light', LIGHT],
	]) {
		writeFileSync(`public/brand/${name}-${theme}.svg`, svgFile(logo, colors.fg, title));
		const [w, h] = name === 'jo-mark' ? [1024, 1024] : [2400, 800];
		const fit = name === 'jo-mark' ? 0.6 : 0.8;
		writeFileSync(`public/brand/${name}-${theme}.png`, await png(canvas(logo, w, h, colors, { fit })));
		writeFileSync(`public/brand/${name}-${theme}.jpg`, await jpg(canvas(logo, w, h, colors, { fit })));
		writeFileSync(`public/brand/${name}-${theme}-transparent.png`, await png(canvas(logo, w, h, { fg: colors.fg }, { fit })));
	}
}

console.log('brand assets written');
