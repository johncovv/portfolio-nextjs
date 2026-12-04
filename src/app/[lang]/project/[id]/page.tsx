import type { Metadata } from 'next';
import type { StaticImageData } from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Lightbox } from '@/components/Lightbox';
import { ProgressiveImage } from '@/components/ProgressiveImage';
import { ProjectLogo } from '@/components/ProjectLogo';
import { getProject, nextProject, projectIds } from '@/data/projects';
import { site } from '@/data/site';
import { htmlLang, locales, ogLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/ui';
import { absolute, alternates, jsonLd } from '@/lib/seo';
import styles from './page.module.css';

type Props = PageProps<'/[lang]/project/[id]'>;

export const dynamicParams = false;

export function generateStaticParams() {
	return projectIds.map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { lang, id } = (await params) as { lang: Locale; id: string };
	const project = getProject(id, lang);
	if (!project) return {};
	const title = `${project.name} · ${site.name}`;
	return {
		title: project.name,
		description: project.tagline,
		alternates: alternates(lang, `/project/${id}`),
		openGraph: {
			type: 'article',
			locale: ogLocale[lang],
			alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
			title,
			description: project.tagline,
			url: `/${lang}/project/${id}`,
			siteName: site.name,
		},
		twitter: { card: 'summary_large_image', title, description: project.tagline },
	};
}

/**
 * Normal screenshots (up to 4:3) show whole at their own ratio; only long,
 * scrolling captures are cropped to 16:9 with a fade at the bottom.
 */
const isLong = (img: StaticImageData) => img.height / img.width > 0.75;

const hostOf = (url: string) => new URL(url).host.replace(/^www\./, '');

export default async function ProjectPage({ params }: Props) {
	const { lang, id } = (await params) as { lang: Locale; id: string };
	const project = getProject(id, lang);
	if (!project) notFound();
	const t = getDictionary(lang).project;
	const status = getDictionary(lang).status;

	const next = nextProject(project.id, lang);
	const [cover, ...shots] = project.images ?? [];

	const pageUrl = absolute(`/${lang}/project/${project.id}`);
	const structured = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'CreativeWork',
				'@id': `${pageUrl}#work`,
				name: project.name,
				headline: project.name,
				description: project.tagline,
				abstract: project.description.join(' '),
				url: pageUrl,
				inLanguage: htmlLang[lang],
				image: absolute(`/${lang}/project/${project.id}/opengraph-image`),
				...(project.url && { sameAs: project.url }),
				...(project.stack && { keywords: project.stack.join(', ') }),
				creator: { '@id': absolute('/#person') },
				author: { '@type': 'Person', '@id': absolute('/#person'), name: site.name, url: site.url },
			},
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: site.name, item: absolute(`/${lang}`) },
					{
						'@type': 'ListItem',
						position: 2,
						name: getDictionary(lang).nav.projects,
						item: absolute(`/${lang}#projects`),
					},
					{ '@type': 'ListItem', position: 3, name: project.name, item: pageUrl },
				],
			},
		],
	};

	return (
		<article className={`container ${styles.article}`}>
			<script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />

			<Link href={`/${lang}#projects`} className={styles.back}>
				{t.back}
			</Link>

			<div className={styles.title}>
				<ProjectLogo logo={project.logo} name={project.name} size={48} decorative />
				<h1>{project.name}</h1>
			</div>
			<p className={styles.tagline}>{project.tagline}</p>

			<div className={styles.meta}>
				<span className={styles.status}>
					<span className={styles.dot} data-status={project.status} />
					{status[project.status]}
				</span>
				{project.company && <span>{project.company}</span>}
				{project.role && <span>{project.role}</span>}
				{project.url && (
					<a href={project.url} target="_blank" aria-describedby="new-tab" rel="noopener" className={styles.external}>
						{hostOf(project.url)} ↗
					</a>
				)}
				{project.github && (
					<a
						href={project.github}
						target="_blank"
						aria-describedby="new-tab"
						rel="noopener"
						className={styles.external}
					>
						GitHub ↗
					</a>
				)}
			</div>

			{cover && (
				<a
					href={cover.src.src}
					data-gallery-index={0}
					data-tall={isLong(cover.src) || undefined}
					style={isLong(cover.src) ? undefined : { aspectRatio: `${cover.src.width} / ${cover.src.height}` }}
					className={styles.cover}
				>
					<ProgressiveImage
						src={cover.src}
						alt={`${project.name}: ${cover.title}`}
						sizes="(max-width: 960px) 100vw, 912px"
						preload
					/>
				</a>
			)}

			<section className={styles.section}>
				{project.description.map((p) => (
					<p key={p} className={styles.paragraph}>
						{p}
					</p>
				))}
			</section>

			{project.features && (
				<section className={styles.section}>
					<h2 className={styles.label}>{t.covers}</h2>
					<ol className={styles.list}>
						{project.features.map((f, i) => (
							<li key={f} className={styles.step}>
								<span className={`mono ${styles.n}`}>{String(i + 1).padStart(2, '0')}</span>
								{f}
							</li>
						))}
					</ol>
				</section>
			)}

			{project.highlights && (
				<section className={styles.section}>
					<h2 className={styles.label}>{t.highlights}</h2>
					<ul className={styles.list}>
						{project.highlights.map((h) => (
							<li key={h} className={styles.step}>
								{h}
							</li>
						))}
					</ul>
				</section>
			)}

			{project.usedBy && (
				<section className={styles.section}>
					<h2 className={styles.label}>{t.usedBy}</h2>
					<ul className={styles.list}>
						{project.usedBy.map((c) => (
							<li key={c.name}>
								<a href={c.url} target="_blank" aria-describedby="new-tab" rel="noopener" className={styles.row}>
									<ProjectLogo logo={{ src: c.logo, alt: c.alt }} name={c.name} decorative />
									<span className={styles.rowName}>{c.name}</span>
									<span className={`mono ${styles.host}`}>{hostOf(c.url)}</span>
								</a>
							</li>
						))}
					</ul>
				</section>
			)}

			{shots.length > 0 && (
				<section className={styles.section}>
					<h2 className={styles.label}>{t.screens}</h2>
					<div className={styles.gallery}>
						{shots.map((g, i) => (
							<figure key={g.src.src} className={styles.figure}>
								<a href={g.src.src} data-gallery-index={i + 1}>
									<ProgressiveImage
										src={g.src}
										alt={`${project.name}: ${g.title}`}
										sizes="(max-width: 640px) 100vw, 448px"
									/>
								</a>
								<figcaption>{g.title}</figcaption>
							</figure>
						))}
					</div>
				</section>
			)}

			{project.images && (
				<Lightbox
					images={project.images}
					name={project.name}
					labels={{ close: t.close, previous: t.previous, next: t.nextImage, scroll: t.scroll }}
				/>
			)}

			{project.stack && (
				<section className={styles.section}>
					<h2 className={styles.label}>{t.stack}</h2>
					<div className={styles.chips}>
						{project.stack.map((s) => (
							<span key={s} className={styles.chip}>
								{s}
							</span>
						))}
					</div>
				</section>
			)}

			{project.partners && (
				<section className={styles.section}>
					<h2 className={styles.label}>{t.partners}</h2>
					<ul className={styles.list}>
						{project.partners.map((p) => (
							<li key={p.name} className={styles.partner}>
								<a href={p.url} target="_blank" aria-describedby="new-tab" rel="noopener" className={styles.rowName}>
									{p.name}
								</a>
								{p.job && <span className={styles.job}>{p.job}</span>}
							</li>
						))}
					</ul>
				</section>
			)}

			{next.id !== project.id && (
				<Link href={`/${lang}/project/${next.id}`} className={styles.next}>
					<span className={styles.nextLabel}>{t.next}</span>
					<span className={styles.spacer} />
					<ProjectLogo logo={next.logo} name={next.name} decorative />
					<span className={styles.nextName}>{next.name} →</span>
				</Link>
			)}
		</article>
	);
}
