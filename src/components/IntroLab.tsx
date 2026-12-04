'use client';

import { useState } from 'react';

import { introVariants, Splash, type IntroVariant } from './Splash';
import styles from './IntroLab.module.css';

/** Temporary page to compare intro animations; removed once one is chosen. */
export function IntroLab() {
	const [play, setPlay] = useState<{ variant: IntroVariant; run: number } | null>(null);

	return (
		<section className={`container ${styles.root}`}>
			<h1 className={styles.title}>Intro lab</h1>
			<p className={styles.text}>Clique para tocar cada animação sobre esta página. Clique de novo para repetir.</p>
			<div className={styles.grid}>
				{(Object.keys(introVariants) as IntroVariant[]).map((v) => (
					<button
						key={v}
						type="button"
						className={styles.button}
						aria-pressed={play?.variant === v}
						onClick={() => setPlay({ variant: v, run: (play?.run ?? 0) + 1 })}
					>
						{introVariants[v]}
					</button>
				))}
			</div>
			{play && <Splash key={play.run} variant={play.variant} force />}
		</section>
	);
}
