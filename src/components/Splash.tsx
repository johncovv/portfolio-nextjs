import { markPaths, markViewBox, wordmarkPaths, wordmarkViewBox } from './logo-paths';
import styles from './Splash.module.css';

/** Intro variants under test; see the intro lab page. */
export const introVariants = {
	b: 'B · Subida com cortina',
	e: 'E · Encaixe do JC',
	f: 'F · Preenchimento',
	g: 'G · Corte ao meio',
	h: 'H · Cascata',
	i: 'I · Brilho e íris',
} as const;

export type IntroVariant = keyof typeof introVariants;

/** Variant used on the site while the options are being compared. */
export const SITE_INTRO: IntroVariant = 'b';

const ordered = [...wordmarkPaths.filter((p) => !p.accent), ...wordmarkPaths.filter((p) => p.accent)];

function Wordmark({ className, outline }: { className?: string; outline?: boolean }) {
	return (
		<svg viewBox={wordmarkViewBox} className={`${styles.logo} ${className ?? ''}`}>
			{ordered.map((p, i) => (
				<path
					key={p.d}
					d={p.d}
					className={outline ? styles.outline : p.accent ? styles.accent : styles.base}
					style={{ '--i': i } as React.CSSProperties}
				/>
			))}
		</svg>
	);
}

/**
 * Intro animation overlay. Pure CSS, so it runs before hydration and never blocks
 * the page; the theme script skips it on navigations within the site unless
 * `force` is set (used by the intro lab).
 */
export function Splash({ variant = SITE_INTRO, force }: { variant?: IntroVariant; force?: boolean }) {
	return (
		<div className={`${styles.splash} ${styles[variant]} ${force ? styles.forced : ''}`} aria-hidden="true">
			{variant === 'e' && (
				<svg viewBox={markViewBox} className={styles.mark}>
					{markPaths.map((p) => (
						<path
							key={p.d}
							d={p.d}
							className={p.accent ? `${styles.accent} ${styles.c}` : `${styles.base} ${styles.j}`}
						/>
					))}
				</svg>
			)}

			{variant === 'f' && (
				<div className={styles.layers}>
					<Wordmark outline />
					<Wordmark className={styles.fill} />
				</div>
			)}

			{variant === 'i' && (
				<div className={styles.layers}>
					<Wordmark className={styles.dim} />
					<Wordmark className={styles.shine} />
				</div>
			)}

			{(variant === 'b' || variant === 'g' || variant === 'h') && <Wordmark />}
		</div>
	);
}
