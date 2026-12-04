import { wordmarkPaths, wordmarkViewBox } from './logo-paths';
import styles from './Splash.module.css';

/**
 * Intro animation: the wordmark is drawn stroke by stroke, filled, then the
 * overlay fades away. Pure CSS, so it runs before hydration and never blocks the
 * page; the theme script skips it after the first visit in a session.
 */
export function Splash() {
	return (
		<div className={styles.splash} aria-hidden="true">
			<svg viewBox={wordmarkViewBox} className={styles.logo}>
				{wordmarkPaths.map((p, i) => (
					<path
						key={p.d}
						d={p.d}
						pathLength={1}
						className={p.accent ? styles.accent : styles.base}
						style={{ '--i': i } as React.CSSProperties}
					/>
				))}
			</svg>
		</div>
	);
}
