import Link from 'next/link';

import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import styles from './Header.module.css';

export const sections = [
	{ id: 'projetos', label: 'Projetos' },
	{ id: 'experiencia', label: 'Experiência' },
	{ id: 'stack', label: 'Stack' },
	{ id: 'contato', label: 'Contato' },
];

export function Header() {
	return (
		<header className={styles.header}>
			<div className={`container ${styles.inner}`}>
				<Link href="/" aria-label="Início" className={styles.logo}>
					<Logo />
				</Link>
				<div className={styles.actions}>
					<nav aria-label="Seções" className={styles.nav}>
						{sections.map((s) => (
							<Link key={s.id} href={`/#${s.id}`}>
								{s.label}
							</Link>
						))}
					</nav>
					<ThemeToggle />
				</div>
			</div>
		</header>
	);
}
