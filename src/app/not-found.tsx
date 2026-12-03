import Link from 'next/link';

import styles from './not-found.module.css';

export const metadata = { title: 'Página não encontrada' };

export default function NotFound() {
	return (
		<section className={`container ${styles.root}`}>
			<p className={`mono ${styles.code}`}>404</p>
			<h1 className={styles.title}>Página não encontrada</h1>
			<p className={styles.text}>O endereço pode ter mudado ou não existe mais.</p>
			<div className={styles.actions}>
				<Link href="/" className={styles.primary}>
					Voltar ao início
				</Link>
				<Link href="/#projetos" className={styles.secondary}>
					Ver projetos
				</Link>
			</div>
		</section>
	);
}
