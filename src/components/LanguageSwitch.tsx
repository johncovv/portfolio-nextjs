'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { LOCALE_COOKIE, locales, type Locale } from '@/i18n/config';
import styles from './LanguageSwitch.module.css';

export function LanguageSwitch({ lang, label, block }: { lang: Locale; label: string; block?: boolean }) {
	const pathname = usePathname();
	const rest = pathname.replace(/^\/(en|pt)(?=\/|$)/, '');

	return (
		<div role="group" aria-label={label} className={`${styles.group} ${block ? styles.block : ''}`}>
			{locales.map((l) => (
				<Link
					key={l}
					href={`/${l}${rest}`}
					hrefLang={l}
					aria-current={l === lang ? 'true' : undefined}
					className={styles.option}
					onClick={() => {
						document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
					}}
				>
					{l.toUpperCase()}
				</Link>
			))}
		</div>
	);
}
