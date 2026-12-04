import Link from 'next/link';

import { getProjects } from '@/data/projects';
import { getSiteContent, site, socials } from '@/data/site';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/ui';
import { EmailLink } from './EmailLink';
import { Wordmark } from './Logo';
import styles from './Footer.module.css';

export function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
	const c = getSiteContent(lang);
	const projects = getProjects(lang)
		.filter((p) => !p.archived)
		.slice(0, 5);
	const sections = [
		{ id: 'projects', label: t.nav.projects },
		{ id: 'experience', label: t.nav.experience },
		{ id: 'ai', label: t.nav.ai },
		{ id: 'stack', label: t.nav.stack },
		{ id: 'contact', label: t.nav.contact },
	];

	return (
		<footer className={styles.footer}>
			<div className={`container ${styles.grid}`}>
				<div className={styles.brand}>
					<Link href={`/${lang}`} aria-label={t.nav.home} className={styles.logo}>
						<Wordmark height={20} />
					</Link>
					<p className={styles.tagline}>
						{site.role}
						<br />
						{c.location}
					</p>
					<EmailLink className={styles.email} />
				</div>

				<nav aria-label={t.footer.navigation} className={styles.column}>
					<h2 className={`mono ${styles.heading}`}>{t.footer.navigation}</h2>
					<ul>
						{sections.map((s) => (
							<li key={s.id}>
								<Link href={`/${lang}#${s.id}`}>{s.label}</Link>
							</li>
						))}
					</ul>
				</nav>

				<nav aria-label={t.footer.projects} className={styles.column}>
					<h2 className={`mono ${styles.heading}`}>{t.footer.projects}</h2>
					<ul>
						{projects.map((p) => (
							<li key={p.id}>
								<Link href={`/${lang}/project/${p.id}`}>{p.name}</Link>
							</li>
						))}
					</ul>
				</nav>

				<div className={styles.column}>
					<h2 className={`mono ${styles.heading}`}>{t.footer.elsewhere}</h2>
					<ul>
						{socials.map((s) => (
							<li key={s.name}>
								<a href={s.url} target="_blank" aria-describedby="new-tab" rel="noopener me">
									{s.name} ↗
								</a>
							</li>
						))}
					</ul>
				</div>
			</div>

			<div className={`container ${styles.bottom}`}>
				<span>
					© {site.firstYear}-{new Date().getFullYear()} {site.name}
				</span>
				<a href="#top">{t.footer.top}</a>
			</div>
		</footer>
	);
}
