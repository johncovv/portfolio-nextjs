'use client';

import { usePathname } from 'next/navigation';

import { LOCALE_COOKIE, type Locale } from '@/i18n/config';
import { GlobeIcon } from './icons';
import styles from './LanguageSwitch.module.css';

const target: Record<Locale, { lang: Locale; short: string; long: string; label: string }> = {
	pt: { lang: 'en', short: 'EN', long: 'English', label: 'Switch to English' },
	en: { lang: 'pt', short: 'PT', long: 'Português', label: 'Mudar para português' },
};

/**
 * Plain <a> on purpose: each locale has its own root layout, so this is always a full
 * page load, and letting the client router try first is what made the page jump.
 *
 * A single button that switches to the other language, same height as the theme toggle. */
export function LanguageSwitch({ lang, block }: { lang: Locale; block?: boolean }) {
	const pathname = usePathname();
	const rest = pathname.replace(/^\/(en|pt)(?=\/|$)/, '');
	const next = target[lang];

	return (
		<a
			href={`/${next.lang}${rest}`}
			hrefLang={next.lang}
			lang={next.lang}
			className={block ? styles.block : styles.button}
			onClick={() => {
				document.cookie = `${LOCALE_COOKIE}=${next.lang}; path=/; max-age=31536000; samesite=lax`;
			}}
		>
			<GlobeIcon size={block ? 16 : 15} />
			<span aria-hidden="true">{block ? next.long : next.short}</span>
			<span className="sr-only">{next.label}</span>
		</a>
	);
}
