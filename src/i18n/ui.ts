import type { Locale } from './config';

const pt = {
	nav: {
		sections: 'Seções',
		main: 'Navegação principal',
		home: 'Início',
		projects: 'Projetos',
		experience: 'Experiência',
		stack: 'Stack',
		contact: 'Contato',
		ai: 'Desenvolvimento com IA',
		more: 'Mais opções',
		close: 'Fechar menu',
		backToTop: 'Voltar ao topo',
		language: 'Idioma',
	},
	theme: { toggle: 'Alternar tema', toLight: 'Tema claro', toDark: 'Tema escuro' },
	hero: { contact: 'Entrar em contato', copy: 'Copiar e-mail', copied: 'Copiado!' },
	featured: { title: 'Em destaque', caseStudy: 'Ver estudo de caso ↗', role: 'Meu papel' },
	projects: {
		filter: 'Filtrar projetos',
		empty: 'Nenhum projeto nesta categoria.',
		showArchived: 'Ver projetos antigos ({n})',
		hideArchived: 'Ocultar projetos antigos',
	},
	contact: {
		title: 'Vamos conversar',
		text: 'Se tiver um projeto, uma vaga ou só quiser trocar uma ideia, me chame por e-mail ou LinkedIn.',
	},
	project: {
		back: '← Projetos',
		covers: 'O que ele cobre',
		highlights: 'Destaques',
		usedBy: 'Em uso por',
		screens: 'Telas',
		stack: 'Stack',
		partners: 'Parceiros',
		next: 'Próximo projeto',
		og: 'Projeto',
		close: 'Fechar',
		previous: 'Anterior',
		nextImage: 'Próxima',
		scroll: 'Rolar para baixo',
	},
	notFound: {
		title: 'Página não encontrada',
		text: 'O endereço pode ter mudado ou não existe mais.',
		home: 'Voltar ao início',
		projects: 'Ver projetos',
	},
	a11y: {
		skip: 'Pular para o conteúdo',
		newTab: '(abre em nova aba)',
		results: '{n} projetos',
	},
	footer: { navigation: 'Navegação', projects: 'Projetos', elsewhere: 'Redes', top: 'Voltar ao topo ↑' },
	status: { prod: 'Em produção', dev: 'Em desenvolvimento', off: 'Fora do ar' },
	categories: { all: 'Todos', produto: 'Produtos', gov: 'Governo de SP', pref: 'Prefeitura de SP', cli: 'Clientes' },
};

export type Dictionary = typeof pt;

const en: Dictionary = {
	nav: {
		sections: 'Sections',
		main: 'Main navigation',
		home: 'Home',
		projects: 'Projects',
		experience: 'Experience',
		stack: 'Stack',
		contact: 'Contact',
		ai: 'AI-assisted development',
		more: 'More options',
		close: 'Close menu',
		backToTop: 'Back to top',
		language: 'Language',
	},
	theme: { toggle: 'Toggle theme', toLight: 'Light theme', toDark: 'Dark theme' },
	hero: { contact: 'Get in touch', copy: 'Copy e-mail', copied: 'Copied!' },
	featured: { title: 'Featured', caseStudy: 'Read the case study ↗', role: 'My role' },
	projects: {
		filter: 'Filter projects',
		empty: 'No projects in this category.',
		showArchived: 'Show older projects ({n})',
		hideArchived: 'Hide older projects',
	},
	contact: {
		title: "Let's talk",
		text: 'If you have a project, a role or just want to talk, reach me by e-mail or LinkedIn.',
	},
	project: {
		back: '← Projects',
		covers: 'What it covers',
		highlights: 'Highlights',
		usedBy: 'Used by',
		screens: 'Screens',
		stack: 'Stack',
		partners: 'Partners',
		next: 'Next project',
		og: 'Project',
		close: 'Close',
		previous: 'Previous',
		nextImage: 'Next',
		scroll: 'Scroll down',
	},
	notFound: {
		title: 'Page not found',
		text: 'The address may have changed or no longer exists.',
		home: 'Back to home',
		projects: 'See projects',
	},
	a11y: {
		skip: 'Skip to content',
		newTab: '(opens in a new tab)',
		results: '{n} projects',
	},
	footer: { navigation: 'Navigation', projects: 'Projects', elsewhere: 'Elsewhere', top: 'Back to top ↑' },
	status: { prod: 'In production', dev: 'In development', off: 'Offline' },
	categories: { all: 'All', produto: 'Products', gov: 'São Paulo State', pref: 'São Paulo City', cli: 'Clients' },
};

const dictionaries: Record<Locale, Dictionary> = { pt, en };

export const getDictionary = (locale: Locale) => dictionaries[locale];
