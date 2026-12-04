import Link from 'next/link';

import { CopyEmailButton } from '@/components/CopyEmailButton';
import { EmailLink } from '@/components/EmailLink';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';
import { ProjectList } from '@/components/ProjectList';
import { ProjectLogo } from '@/components/ProjectLogo';
import { getProjects } from '@/data/projects';
import { getSiteContent, site, skills, socials, socialUrl } from '@/data/site';
import { htmlLang, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/ui';
import { absolute, jsonLd } from '@/lib/seo';
import styles from './page.module.css';

export default async function Home({ params }: PageProps<'/[lang]'>) {
	const lang = (await params).lang as Locale;
	const t = getDictionary(lang);
	const c = getSiteContent(lang);
	const projects = getProjects(lang);
	const featured = projects.find((p) => p.featured)!;

	const person = {
		'@type': 'Person',
		'@id': absolute('/#person'),
		name: site.name,
		alternateName: site.alias,
		url: site.url,
		image: absolute(`/${lang}/opengraph-image`),
		jobTitle: 'Tech Lead',
		description: c.description,
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'São Bernardo do Campo',
			addressRegion: 'SP',
			addressCountry: 'BR',
		},
		worksFor: { '@type': 'Organization', name: 'BNP Soluções em TI', url: 'https://www.bnpsolucoes.com.br/' },
		knowsAbout: skills,
		sameAs: socials.map((s) => s.url),
	};
	const structured = {
		'@context': 'https://schema.org',
		'@graph': [
			person,
			{
				'@type': 'WebSite',
				'@id': absolute('/#website'),
				url: site.url,
				name: site.name,
				inLanguage: htmlLang[lang],
				publisher: { '@id': absolute('/#person') },
			},
			{
				'@type': 'ProfilePage',
				url: absolute(`/${lang}`),
				inLanguage: htmlLang[lang],
				mainEntity: { '@id': absolute('/#person') },
				isPartOf: { '@id': absolute('/#website') },
			},
		],
	};

	return (
		<>
			<script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />

			<section className={`container ${styles.hero}`}>
				<h1 className={styles.name}>{site.name}</h1>
				<p className={styles.role}>
					{site.role} · {c.location}
				</p>
				<p className={styles.intro}>{c.intro}</p>
				<div className={styles.ctas}>
					<a href="#contact" className={styles.primary}>
						{t.hero.contact}
					</a>
					<CopyEmailButton labels={t.hero} className={styles.secondary} />
					<a
						href={socialUrl('GitHub')}
						aria-label="GitHub"
						className={styles.icon}
						target="_blank"
						aria-describedby="new-tab"
						rel="noopener"
					>
						<GitHubIcon />
					</a>
					<a
						href={socialUrl('LinkedIn')}
						aria-label="LinkedIn"
						className={styles.icon}
						target="_blank"
						aria-describedby="new-tab"
						rel="noopener"
					>
						<LinkedInIcon />
					</a>
				</div>
			</section>

			<section className={`container ${styles.section}`} aria-labelledby="featured">
				<h2 id="featured" className={styles.label}>
					{t.featured.title}
				</h2>
				<div className={styles.card}>
					<div className={styles.cardHead}>
						<div className={styles.cardTitle}>
							<ProjectLogo logo={featured.logo} name={featured.name} size={48} decorative />
							<div>
								<h3 className={styles.cardName}>{featured.name}</h3>
								<div className={styles.muted}>{featured.summary}</div>
							</div>
						</div>
						<Link href={`/${lang}/project/${featured.id}`} className={styles.small}>
							{t.featured.viewProject}
						</Link>
					</div>
					<p className={styles.cardText}>{featured.tagline}</p>
					{featured.features && (
						<div className={styles.chips}>
							{featured.features.map((f) => (
								<span key={f} className={styles.chip}>
									{f}
								</span>
							))}
						</div>
					)}
					{featured.role && (
						<div className={styles.usedBy}>
							<div className={`mono ${styles.caption}`}>{t.featured.role}</div>
							<div className={styles.usedByList}>
								<span>
									{featured.role} · {featured.company}
								</span>
							</div>
						</div>
					)}
				</div>
			</section>

			<section id="projects" className={`container ${styles.section}`}>
				<ProjectList
					projects={projects}
					lang={lang}
					t={{ nav: t.nav, projects: t.projects, status: t.status, categories: t.categories, a11y: t.a11y }}
				/>
			</section>

			<section id="experience" className={`container ${styles.section}`} aria-labelledby="experience-title">
				<h2 id="experience-title" className={styles.label}>
					{t.nav.experience}
				</h2>
				<ol className={styles.timeline}>
					{c.timeline.map((item) => (
						<li key={item.title} className={styles.timelineItem}>
							<div className={`mono ${styles.when}`}>{item.when}</div>
							<div className={styles.timelineBody}>
								<h3 className={styles.itemTitle}>{item.title}</h3>
								<p className={styles.itemText}>{item.text}</p>
							</div>
						</li>
					))}
				</ol>
			</section>

			<section id="ai" className={`container ${styles.section}`} aria-labelledby="ai-title">
				<h2 id="ai-title" className={styles.label} style={{ marginBottom: 8 }}>
					{c.ai.title}
				</h2>
				<p className={styles.text}>{c.ai.intro}</p>
				<ol className={styles.practices}>
					{c.ai.items.map((p, i) => (
						<li key={p.title} className={styles.practice}>
							<div className={`mono ${styles.index}`}>{String(i + 1).padStart(2, '0')}</div>
							<div>
								<h3 className={styles.itemTitle}>{p.title}</h3>
								<p className={styles.itemText}>{p.text}</p>
							</div>
						</li>
					))}
				</ol>
			</section>

			<section id="stack" className={`container ${styles.section}`} aria-labelledby="stack-title">
				<h2 id="stack-title" className={styles.label} style={{ marginBottom: 24 }}>
					{t.nav.stack}
				</h2>
				<div className={styles.stack}>
					{c.stack.map((g) => (
						<div key={g.group}>
							<h3 className={`mono ${styles.caption}`}>{g.group}</h3>
							<ul className={styles.stackList}>
								{g.items.map((i) => (
									<li key={i}>{i}</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</section>

			<section id="contact" className={`container ${styles.section}`}>
				<div className={styles.contact}>
					<div>
						<h2 className={styles.contactTitle}>{t.contact.title}</h2>
						<p className={styles.contactText}>{t.contact.text}</p>
					</div>
					<div>
						<EmailLink className={styles.email} />
						<div className={styles.socials}>
							{socials.map((s) => (
								<a key={s.name} href={s.url} target="_blank" aria-describedby="new-tab" rel="noopener me">
									{s.name}
								</a>
							))}
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
