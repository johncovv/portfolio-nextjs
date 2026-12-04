import { markPaths, markViewBox, wordmarkPaths, wordmarkViewBox } from './logo-paths';

const ratio = (viewBox: string) => {
	const [, , w, h] = viewBox.split(' ').map(Number);
	return w / h;
};

/** The compact "JO." mark. */
export function Logo({ height = 22 }: { height?: number }) {
	return (
		<svg
			viewBox={markViewBox}
			width={Math.round(height * ratio(markViewBox))}
			height={height}
			fill="currentColor"
			aria-hidden="true"
		>
			{markPaths.map((p) => (
				<path key={p.d} d={p.d} fill={p.accent ? 'var(--logo-accent)' : undefined} />
			))}
		</svg>
	);
}

/** The full "Jonathas Oliveira." wordmark, used where there is room for it. */
export function Wordmark({ height = 18 }: { height?: number }) {
	return (
		<svg
			viewBox={wordmarkViewBox}
			width={Math.round(height * ratio(wordmarkViewBox))}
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
