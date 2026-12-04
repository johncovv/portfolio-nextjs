import Link from 'next/link';

import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/ui';
import { LanguageSwitch } from './LanguageSwitch';
import { Wordmark } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import styles from './Header.module.css';

export function Header({ lang, t }: { lang: Locale; t: Dictionary }) {
	const sections = [
		{ id: 'projects', label: t.nav.projects },
		{ id: 'experience', label: t.nav.experience },
		{ id: 'stack', label: t.nav.stack },
		{ id: 'contact', label: t.nav.contact },
	];

	return (
		<header className={styles.header}>
			<div className={`container ${styles.inner}`}>
				<Link href={`/${lang}`} aria-label={t.nav.home} className={styles.logo}>
					<Wordmark />
				</Link>
				<div className={styles.actions}>
					<nav aria-label={t.nav.sections} className={styles.nav}>
						{sections.map((s) => (
							<Link key={s.id} href={`/${lang}#${s.id}`}>
								{s.label}
							</Link>
						))}
					</nav>
					<div className={styles.toggles}>
						<LanguageSwitch lang={lang} />
						<ThemeToggle label={t.theme.toggle} />
					</div>
				</div>
			</div>
		</header>
	);
}
