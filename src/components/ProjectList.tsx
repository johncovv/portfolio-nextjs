'use client';

import { useState } from 'react';
import Link from 'next/link';

import { categories, statusLabel, type Project, type ProjectCategory } from '@/data/projects';
import { ProjectLogo } from './ProjectLogo';
import styles from './ProjectList.module.css';

export function ProjectList({ projects }: { projects: Project[] }) {
	const [filter, setFilter] = useState<ProjectCategory | 'all'>('all');
	const [showArchived, setShowArchived] = useState(false);

	const archivedCount = projects.filter((p) => p.archived).length;
	const shown = projects.filter((p) => (showArchived || !p.archived) && (filter === 'all' || p.category === filter));

	return (
		<>
			<div className={styles.head}>
				<h2 className={styles.title}>Projetos</h2>
				<div className={styles.filters} role="group" aria-label="Filtrar projetos">
					{categories.map((c) => (
						<button
							key={c.key}
							type="button"
							aria-pressed={filter === c.key}
							className={styles.filter}
							onClick={() => setFilter(c.key)}
						>
							{c.label}
						</button>
					))}
				</div>
			</div>

			<ul className={styles.list}>
				{shown.map((p) => (
					<li key={p.id}>
						<Link href={`/project/${p.id}`} className={styles.row}>
							<ProjectLogo logo={p.logo} name={p.name} />
							<span className={styles.main}>
								<span className={styles.name}>{p.name}</span>
								<span className={styles.summary}>{p.summary}</span>
							</span>
							<span className={`mono ${styles.stack}`}>{p.stack?.join(' · ')}</span>
							<span className={styles.status}>
								<span className={styles.dot} data-status={p.status} />
								{statusLabel[p.status]}
							</span>
						</Link>
					</li>
				))}
				{shown.length === 0 && <li className={styles.empty}>Nenhum projeto nesta categoria.</li>}
			</ul>

			{archivedCount > 0 && (
				<button type="button" className={styles.archive} onClick={() => setShowArchived(!showArchived)}>
					{showArchived ? 'Ocultar projetos antigos' : `Ver projetos antigos (${archivedCount})`}
				</button>
			)}
		</>
	);
}
