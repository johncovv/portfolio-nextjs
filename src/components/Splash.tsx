import { wordmarkPaths, wordmarkViewBox } from './logo-paths';
import styles from './Splash.module.css';

/**
 * Which intro to play:
 * - 'b': the wordmark's strokes rise into place one by one (accent strokes last),
 *   then the overlay slides up like a curtain.
 * - 'd': the wordmark is revealed left to right behind a soft edge, then (on
 *   desktop) shrinks and flies to the header logo's spot as the backdrop fades,
 *   so the intro ends exactly where the logo lives.
 */
const VARIANT: 'b' | 'd' = 'd';

/**
 * Pure CSS, so it runs before hydration and never blocks the page; the theme
 * script skips it on navigations within the site.
 */
export function Splash() {
	const ordered = [...wordmarkPaths.filter((p) => !p.accent), ...wordmarkPaths.filter((p) => p.accent)];

	return (
		<div className={`${styles.splash} ${styles[VARIANT]}`} aria-hidden="true">
			<svg viewBox={wordmarkViewBox} className={styles.logo}>
				{ordered.map((p, i) => (
					<path
						key={p.d}
						d={p.d}
						className={p.accent ? styles.accent : styles.base}
						style={{ '--i': i } as React.CSSProperties}
					/>
				))}
			</svg>
		</div>
	);
}
