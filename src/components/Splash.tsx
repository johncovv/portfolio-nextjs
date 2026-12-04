import { wordmarkPaths, wordmarkViewBox } from './logo-paths';
import styles from './Splash.module.css';

function Wordmark({ className }: { className: string }) {
	return (
		<svg viewBox={wordmarkViewBox} className={`${styles.logo} ${className}`}>
			{wordmarkPaths.map((p) => (
				<path key={p.d} d={p.d} className={p.accent ? styles.accent : styles.base} />
			))}
		</svg>
	);
}

/**
 * Intro animation: a dim wordmark lights up as a glow sweeps across it, then the
 * logo rises away and the overlay slides up like a curtain.
 *
 * Pure CSS, so it runs before hydration and never blocks the page; the theme
 * script skips it on navigations within the site.
 */
export function Splash() {
	return (
		<div className={styles.splash} aria-hidden="true">
			<div className={styles.layers}>
				<Wordmark className={styles.dim} />
				<Wordmark className={styles.shine} />
			</div>
		</div>
	);
}
