'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/ui';
import { ArrowUpIcon, CloseIcon, MenuIcon } from './icons';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Logo';
import { toggleTheme } from './theme';
import styles from './MobileNav.module.css';

type Labels = Pick<Dictionary, 'nav' | 'theme'>;

export function MobileNav({ lang, t }: { lang: Locale; t: Labels }) {
	const primary = [
		{ id: 'projects', label: t.nav.projects },
		{ id: 'experience', label: t.nav.experience },
		{ id: 'contact', label: t.nav.contact },
	];
	const more = [
		{ id: 'stack', label: t.nav.stack },
		{ id: 'ai', label: t.nav.ai },
	];

	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 300);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [open]);

	const close = () => setOpen(false);

	return (
		<div className={styles.root}>
			{scrolled && !open && (
				<a href="#top" className={styles.top} aria-label={t.nav.backToTop}>
					<ArrowUpIcon size={20} />
				</a>
			)}

			{open && (
				<>
					<div className={styles.backdrop} onClick={close} aria-hidden="true" />
					<div id="mobile-menu" className={styles.sheet}>
						{more.map((s) => (
							<Link key={s.id} href={`/${lang}#${s.id}`} className={styles.sheetLink} onClick={close}>
								{s.label}
							</Link>
						))}
						<div className={styles.options}>
							<LanguageSwitch lang={lang} label={t.nav.language} block />
							<button type="button" className={styles.themeButton} onClick={toggleTheme}>
								<span className={styles.toLight}>{t.theme.toLight}</span>
								<span className={styles.toDark}>{t.theme.toDark}</span>
							</button>
						</div>
					</div>
				</>
			)}

			<nav aria-label={t.nav.main} className={styles.bar}>
				<Link href={`/${lang}`} aria-label={t.nav.home} className={styles.home} onClick={close}>
					<Logo width={31} height={22} />
				</Link>
				{primary.map((s) => (
					<Link key={s.id} href={`/${lang}#${s.id}`} className={styles.link} onClick={close}>
						{s.label}
					</Link>
				))}
				<button
					type="button"
					className={styles.menuButton}
					onClick={() => setOpen(!open)}
					aria-label={open ? t.nav.close : t.nav.more}
					aria-expanded={open}
					aria-controls="mobile-menu"
				>
					{open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
				</button>
			</nav>
		</div>
	);
}
