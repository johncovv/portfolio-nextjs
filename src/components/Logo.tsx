import { markPaths, markViewBox, wordmarkPaths, wordmarkViewBox } from './logo-paths';

/** The compact "JC" mark. */
export function Logo({ width = 34, height = 24 }: { width?: number; height?: number }) {
	return (
		<svg viewBox={markViewBox} width={width} height={height} fill="currentColor" aria-hidden="true">
			{markPaths.map((p) => (
				<path key={p.d} d={p.d} fill={p.accent ? 'var(--logo-accent)' : undefined} />
			))}
		</svg>
	);
}

/** The full "johncovv" wordmark, used where there is room for it. */
export function Wordmark({ height = 22 }: { height?: number }) {
	const [, , w, h] = wordmarkViewBox.split(' ').map(Number);
	return (
		<svg
			viewBox={wordmarkViewBox}
			width={Math.round((height * w) / h)}
			height={height}
			fill="currentColor"
			aria-hidden="true"
		>
			{wordmarkPaths.map((p) => (
				<path key={p.d} d={p.d} fill={p.accent ? 'var(--logo-accent)' : undefined} />
			))}
		</svg>
	);
}
