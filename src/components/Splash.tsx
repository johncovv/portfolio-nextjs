import { markPaths, markViewBox, wordmarkPaths, wordmarkViewBox } from './logo-paths';
import styles from './Splash.module.css';

/**
 * Which intro to play:
 * - 'b': the wordmark's strokes rise into place one by one (accent strokes last),
 *   then the overlay slides up like a curtain.
 * - 'c': the compact JC mark appears and opens into the full wordmark, revealed
 *   from the centre outwards, then the overlay fades out.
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
			<div className={styles.stage}>
				{VARIANT === 'c' && (
					<svg viewBox={markViewBox} className={styles.mark}>
						{markPaths.map((p) => (
							<path key={p.d} d={p.d} className={p.accent ? styles.accent : styles.base} />
						))}
					</svg>
				)}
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
		</div>
	);
}
