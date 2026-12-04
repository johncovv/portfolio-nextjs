import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ProjectLogo } from '@/components/ProjectLogo';
import { getProject, nextProject, projects, statusLabel } from '@/data/projects';
import { site } from '@/data/site';
import styles from './page.module.css';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
	return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const project = getProject((await params).id);
	if (!project) return {};
	return {
		title: project.name,
		description: project.tagline,
		alternates: { canonical: `/project/${project.id}` },
		openGraph: { title: `${project.name} · ${site.name}`, description: project.tagline, url: `/project/${project.id}` },
	};
}

const hostOf = (url: string) => new URL(url).host.replace(/^www\./, '');

export default async function ProjectPage({ params }: Props) {
	const project = getProject((await params).id);
	if (!project) notFound();

	const next = nextProject(project.id);
	const [cover, ...shots] = project.images ?? [];

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'CreativeWork',
		name: project.name,
		description: project.tagline,
		url: `${site.url}/project/${project.id}`,
		...(project.url && { sameAs: project.url }),
		author: { '@type': 'Person', name: site.name, url: site.url },
		...(project.stack && { keywords: project.stack.join(', ') }),
	};

	return (
		<article className={`container ${styles.article}`}>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
			/>

			<Link href="/#projetos" className={styles.back}>
				← Projetos
			</Link>

			<div className={styles.title}>
				<ProjectLogo logo={project.logo} name={project.name} size={48} />
				<h1>{project.name}</h1>
			</div>
			<p className={styles.tagline}>{project.tagline}</p>

			<div className={styles.meta}>
				<span className={styles.status}>
					<span className={styles.dot} data-status={project.status} />
					{statusLabel[project.status]}
				</span>
				{project.company && <span>{project.company}</span>}
				{project.role && <span>{project.role}</span>}
				{project.url && (
					<a href={project.url} target="_blank" rel="noopener" className={styles.external}>
						{hostOf(project.url)} ↗
					</a>
				)}
				{project.github && (
					<a href={project.github} target="_blank" rel="noopener" className={styles.external}>
						GitHub ↗
					</a>
				)}
				{project.design && (
					<a href={project.design.url} target="_blank" rel="noopener" className={styles.external}>
						{project.design.type} ↗
					</a>
				)}
			</div>

			{cover && (
				<a href={cover.url} target="_blank" rel="noopener" className={styles.cover}>
					<Image
						src={cover.url}
						alt={`${project.name} — ${cover.title}`}
						width={1600}
						height={900}
						sizes="(max-width: 960px) 100vw, 912px"
						priority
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
					<h2 className={styles.label}>O que ele cobre</h2>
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
					<h2 className={styles.label}>Destaques</h2>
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
					<h2 className={styles.label}>Em uso por</h2>
					<ul className={styles.list}>
						{project.usedBy.map((c) => (
							<li key={c.name}>
								<a href={c.url} target="_blank" rel="noopener" className={styles.row}>
									<ProjectLogo logo={{ src: c.logo, alt: c.alt }} name={c.name} />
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
					<h2 className={styles.label}>Telas</h2>
					<div className={styles.gallery}>
						{shots.map((g) => (
							<figure key={g.url} className={styles.figure}>
								<a href={g.url} target="_blank" rel="noopener">
									<Image
										src={g.url}
										alt={`${project.name} — ${g.title}`}
										width={1200}
										height={750}
										sizes="(max-width: 640px) 100vw, 448px"
									/>
								</a>
								<figcaption>{g.title}</figcaption>
							</figure>
						))}
					</div>
				</section>
			)}

			{project.stack && (
				<section className={styles.section}>
					<h2 className={styles.label}>Stack</h2>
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
					<h2 className={styles.label}>Parceiros</h2>
					<ul className={styles.list}>
						{project.partners.map((p) => (
							<li key={p.name} className={styles.partner}>
								<a href={p.url} target="_blank" rel="noopener" className={styles.rowName}>
									{p.name}
								</a>
								{p.job && <span className={styles.job}>{p.job}</span>}
							</li>
						))}
					</ul>
				</section>
			)}

			{next.id !== project.id && (
				<Link href={`/project/${next.id}`} className={styles.next}>
					<span className={styles.nextLabel}>Próximo projeto</span>
					<span className={styles.spacer} />
					<ProjectLogo logo={next.logo} name={next.name} />
					<span className={styles.nextName}>{next.name} →</span>
				</Link>
			)}
		</article>
	);
}
