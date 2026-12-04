'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';

import { defaultLocale, isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/ui';
import styles from './not-found.module.css';

export default function NotFound() {
	const param = useParams<{ lang?: string }>().lang ?? '';
	const lang = isLocale(param) ? param : defaultLocale;
	const t = getDictionary(lang).notFound;

	return (
		<section className={`container ${styles.root}`}>
			<title>{t.title}</title>
			<meta name="robots" content="noindex" />
			<p className={`mono ${styles.code}`}>404</p>
			<h1 className={styles.title}>{t.title}</h1>
			<p className={styles.text}>{t.text}</p>
			<div className={styles.actions}>
				<Link href={`/${lang}`} className={styles.primary}>
					{t.home}
				</Link>
				<Link href={`/${lang}#projects`} className={styles.secondary}>
					{t.projects}
				</Link>
			</div>
		</section>
	);
}
