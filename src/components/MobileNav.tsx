'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

import { ArrowUpIcon, CloseIcon, MenuIcon } from './icons';
import { Logo } from './Logo';
import { toggleTheme } from './theme';
import styles from './MobileNav.module.css';

const primary = [
	{ id: 'projetos', label: 'Projetos' },
	{ id: 'experiencia', label: 'Experiência' },
	{ id: 'contato', label: 'Contato' },
];

const more = [
	{ id: 'stack', label: 'Stack' },
	{ id: 'ia', label: 'Desenvolvimento com IA' },
];

export function MobileNav() {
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
				<a href="#topo" className={styles.top} aria-label="Voltar ao topo">
					<ArrowUpIcon size={20} />
				</a>
			)}

			{open && (
				<>
					<div className={styles.backdrop} onClick={close} aria-hidden="true" />
					<div id="mobile-menu" className={styles.sheet}>
						{more.map((s) => (
							<Link key={s.id} href={`/#${s.id}`} className={styles.sheetLink} onClick={close}>
								{s.label}
							</Link>
						))}
						<button type="button" className={styles.themeButton} onClick={toggleTheme}>
							<span className={styles.toLight}>Tema claro</span>
							<span className={styles.toDark}>Tema escuro</span>
						</button>
					</div>
				</>
			)}

			<nav aria-label="Navegação principal" className={styles.bar}>
				<Link href="/" aria-label="Início" className={styles.home} onClick={close}>
					<Logo width={31} height={22} />
				</Link>
				{primary.map((s) => (
					<Link key={s.id} href={`/#${s.id}`} className={styles.link} onClick={close}>
						{s.label}
					</Link>
				))}
				<button
					type="button"
					className={styles.menuButton}
					onClick={() => setOpen(!open)}
					aria-label={open ? 'Fechar menu' : 'Mais opções'}
					aria-expanded={open}
					aria-controls="mobile-menu"
				>
					{open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
				</button>
			</nav>
		</div>
	);
}
