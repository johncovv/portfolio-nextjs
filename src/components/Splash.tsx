import { wordmarkPaths, wordmarkViewBox } from './logo-paths';
import styles from './Splash.module.css';

/**
 * Intro animation: the wordmark's strokes rise into place one by one (accent
 * strokes last), then the overlay slides up like a curtain to reveal the page.
 * Pure CSS, so it runs before hydration and never blocks the page; the theme
 * script skips it on navigations within the site.
 */
export function Splash() {
	const ordered = [...wordmarkPaths.filter((p) => !p.accent), ...wordmarkPaths.filter((p) => p.accent)];

	return (
		<div className={styles.splash} aria-hidden="true">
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
