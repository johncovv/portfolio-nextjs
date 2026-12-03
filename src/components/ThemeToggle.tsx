'use client';

import { MoonIcon, SunIcon } from './icons';
import { toggleTheme } from './theme';
import styles from './ThemeToggle.module.css';

export function ThemeToggle() {
	return (
		<button type="button" className={styles.button} onClick={toggleTheme} aria-label="Alternar tema">
			<SunIcon className={styles.sun} />
			<MoonIcon className={styles.moon} />
		</button>
	);
}
