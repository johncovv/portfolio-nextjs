import { wordmarkPaths, wordmarkViewBox } from './logo-paths';
import styles from './Splash.module.css';

/**
 * Which intro to play:
 * - 'b': the wordmark's strokes rise into place one by one (accent strokes last),
 *   then the overlay slides up like a curtain.
 * - 'c': the wordmark's own J and C start side by side as the "JC" mark, then
 *   slide apart to their places while the other letters grow in between.
 */
const VARIANT: 'b' | 'c' = 'c';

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
						className={`${p.accent ? styles.accent : styles.base} ${p.part === 'j' ? styles.partJ : p.part === 'c' ? styles.partC : styles.rest}`}
						style={{ '--i': i } as React.CSSProperties}
					/>
				))}
			</svg>
		</div>
	);
}
