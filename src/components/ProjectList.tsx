'use client';

import { useState } from 'react';
import Link from 'next/link';

import { categoryKeys, type Project, type ProjectCategory } from '@/data/projects';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/ui';
import { ProjectLogo } from './ProjectLogo';
import styles from './ProjectList.module.css';

type Labels = Pick<Dictionary, 'nav' | 'projects' | 'status' | 'categories' | 'a11y'>;

export function ProjectList({ projects, lang, t }: { projects: Project[]; lang: Locale; t: Labels }) {
	const [filter, setFilter] = useState<ProjectCategory | 'all'>('all');
	const [showArchived, setShowArchived] = useState(false);

	const archivedCount = projects.filter((p) => p.archived).length;
	const shown = projects.filter((p) => (showArchived || !p.archived) && (filter === 'all' || p.category === filter));

	return (
		<>
			<div className={styles.head}>
				<h2 className={styles.title}>{t.nav.projects}</h2>
				<div className={styles.filters} role="group" aria-label={t.projects.filter}>
					{categoryKeys.map((key) => (
						<button
							key={key}
							type="button"
							aria-pressed={filter === key}
							className={styles.filter}
							onClick={() => setFilter(key)}
						>
							{t.categories[key]}
						</button>
					))}
				</div>
			</div>

			<p className="sr-only" aria-live="polite">
				{t.a11y.results.replace('{n}', String(shown.length))}
			</p>

			<ul id="project-list" className={styles.list}>
				{shown.map((p) => (
					<li key={p.id}>
						<Link href={`/${lang}/project/${p.id}`} className={styles.row}>
							<ProjectLogo logo={p.logo} name={p.name} decorative />
							<span className={styles.main}>
								<span className={styles.name}>{p.name}</span>
								<span className={styles.summary}>{p.summary}</span>
							</span>
							<span className={`mono ${styles.stack}`}>{p.stack?.join(' · ')}</span>
							<span className={styles.status}>
								<span className={styles.dot} data-status={p.status} />
								{t.status[p.status]}
							</span>
						</Link>
					</li>
				))}
				{shown.length === 0 && <li className={styles.empty}>{t.projects.empty}</li>}
			</ul>

			{archivedCount > 0 && (
				<button
					type="button"
					className={styles.archive}
					aria-expanded={showArchived}
					aria-controls="project-list"
					onClick={() => setShowArchived(!showArchived)}
				>
					{showArchived ? t.projects.hideArchived : t.projects.showArchived.replace('{n}', String(archivedCount))}
				</button>
			)}
		</>
	);
}
