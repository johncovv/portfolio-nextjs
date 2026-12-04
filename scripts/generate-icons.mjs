// Regenerates favicon, app icons and the SVG icon from the logo paths.
// Run with: node scripts/generate-icons.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const source = readFileSync(new URL('../src/components/logo-paths.ts', import.meta.url), 'utf8');
const block = source.slice(source.indexOf('export const markPaths'), source.indexOf('/** Full'));
const paths = [...block.matchAll(/d: '([^']+)',?(\s*accent: true)?/g)].map((m) => ({ d: m[1], accent: !!m[2] }));
if (paths.length !== 2) throw new Error(`expected 2 mark paths, found ${paths.length}`);
const accent = { dark: '#6E9BFF', light: '#2F5FD0' };

const BG = '#0A0A0A';
const FG = '#EDEDED';

/** The JC mark centred on a square tile; `pad` is the share of empty space around it. */
function tile(size, pad, rounded) {
	const inner = size * (1 - pad * 2);
	const scale = inner / 1058;
	const x = (size - 1058 * scale) / 2;
	const y = (size - 750 * scale) / 2;
	const r = rounded ? size * 0.22 : 0;
	const body = paths.map((p) => `<path d="${p.d}" fill="${p.accent ? accent.dark : FG}"/>`).join('');
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${r}" fill="${BG}"/><g transform="translate(${x} ${y}) scale(${scale})">${body}</g></svg>`;
}

const png = (svg) => sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();

const files = {
	'public/icons/icon-192.png': tile(192, 0.18, true),
	'public/icons/icon-512.png': tile(512, 0.18, true),
	'public/icons/icon-maskable-512.png': tile(512, 0.28, false),
	'public/icons/apple-touch-icon.png': tile(180, 0.18, false),
};
for (const [file, svg] of Object.entries(files)) writeFileSync(file, await png(svg));

// favicon.ico with 16, 32 and 48px PNG frames.
const frames = await Promise.all([16, 32, 48].map((s) => png(tile(s, 0.08, true))));
const header = Buffer.alloc(6 + 16 * frames.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(frames.length, 4);
let offset = header.length;
frames.forEach((data, i) => {
	const size = [16, 32, 48][i];
	const e = 6 + i * 16;
	header.writeUInt8(size, e);
	header.writeUInt8(size, e + 1);
	header.writeUInt16LE(1, e + 4);
	header.writeUInt16LE(32, e + 6);
	header.writeUInt32LE(data.length, e + 8);
	header.writeUInt32LE(offset, e + 12);
	offset += data.length;
});
writeFileSync('public/favicon.ico', Buffer.concat([header, ...frames]));

// Scalable icon that follows the browser's colour scheme.
const svgPaths = paths.map((p) => `<path class="${p.accent ? 'a' : 'f'}" d="${p.d}"/>`).join('');
writeFileSync(
	'public/icon.svg',
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -234 1218 1218"><style>.f{fill:#171717}.a{fill:${accent.light}}@media (prefers-color-scheme:dark){.f{fill:${FG}}.a{fill:${accent.dark}}}</style>${svgPaths}</svg>\n`,
);

console.log('icons written');
