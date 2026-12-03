export type ProjectCategory = 'gov' | 'pref' | 'cli' | 'pes';
export type ProjectStatus = 'prod' | 'dev' | 'off';

export interface Project {
	id: string;
	name: string;
	/** One line, shown in lists. */
	summary: string;
	/** Subtitle on the project page. */
	tagline: string;
	category: ProjectCategory;
	status: ProjectStatus;
	/** Older work, hidden behind "Ver projetos antigos". */
	archived?: boolean;
	featured?: boolean;
	logo: { src: string; alt: string; darkTile?: boolean };
	url?: string;
	github?: string;
	design?: { type: 'Figma'; url: string };
	company?: string;
	role?: string;
	stack: string[];
	description: string[];
	features?: string[];
	usedBy?: Array<{ name: string; url: string; logo: string; alt: string }>;
	images?: Array<{ title: string; url: string }>;
	partners?: Array<{ name: string; url: string; job?: string }>;
}

export const categories: Array<{ key: ProjectCategory | 'all'; label: string }> = [
	{ key: 'all', label: 'Todos' },
	{ key: 'gov', label: 'Governo de SP' },
	{ key: 'pref', label: 'Prefeitura de SP' },
	{ key: 'cli', label: 'Clientes' },
	{ key: 'pes', label: 'Pessoais' },
];

export const statusLabel: Record<ProjectStatus, string> = {
	prod: 'Em produção',
	dev: 'Em desenvolvimento',
	off: 'Fora do ar',
};

const BNP = { name: 'BNP Soluções', url: 'https://www.bnpsolucoes.com.br/' };
const logo = (file: string) => `/assets/logos/${file}`;

export const projects: Project[] = [
	{
		id: 'fase-pro',
		name: 'Fase Pro',
		summary: 'Gestão de fomento cultural',
		tagline: 'Plataforma de gestão de fomento cultural, do edital à prestação de contas.',
		category: 'gov',
		status: 'prod',
		featured: true,
		logo: { src: logo('fase-pro.svg'), alt: 'Logo do Fase Pro' },
		url: 'https://fase.pro/',
		company: 'Produto · BNP Soluções',
		role: '[SEU PAPEL]',
		stack: ['TypeScript'],
		description: [
			'O Fase Pro é o núcleo por trás dos principais sistemas de gestão de fomento cultural do país, usado por órgãos públicos e privados.',
			'Ele cobre o ciclo inteiro de um edital — da inscrição de projetos à prestação de contas — incluindo contratação com assinatura manual ou digital e gestão de recursos.',
		],
		features: [
			'Inscrição de projetos',
			'Análise de documentação',
			'Avaliação de projetos',
			'Ranqueamento',
			'Contratação com assinatura manual ou digital',
			'Recursos e complementos',
			'Prestação de contas',
		],
		usedBy: [
			{
				name: 'Proac Editais e Proac ICMS',
				url: 'https://sistemaproac.sp.gov.br',
				logo: logo('gov-sp.png'),
				alt: 'Brasão do Governo de SP',
			},
			{
				name: 'Lei Paulo Gustavo · Estado de SP',
				url: 'https://leipaulogustavo.sp.gov.br/',
				logo: logo('lpg.png'),
				alt: 'Logo Lei Paulo Gustavo',
			},
			{
				name: 'Lei Paulo Gustavo · Prefeitura de SP',
				url: 'https://leipaulogustavo.prefeitura.sp.gov.br/',
				logo: logo('lpg-smc.png'),
				alt: 'Logo Lei Paulo Gustavo SMC',
			},
			{
				name: 'Porta de Entrada · Prefeitura de SP',
				url: 'https://portadeentrada.prefeitura.sp.gov.br/',
				logo: logo('prefeitura-sp.png'),
				alt: 'Brasão da cidade de São Paulo',
			},
			{
				name: 'Sistema de editais da APAA',
				url: 'https://editaisapaa.org.br/',
				logo: logo('fase-pro.svg'),
				alt: 'Logo do Fase Pro',
			},
		],
		partners: [BNP],
	},
	{
		id: 'agenda-viva',
		name: 'Agenda Viva SP',
		summary: 'Calendário de eventos do Estado de SP',
		tagline: 'Calendário centralizado de eventos culturais e esportivos de todo o estado de São Paulo.',
		category: 'gov',
		status: 'prod',
		logo: { src: logo('viva-sp.svg'), alt: 'Logo Agenda Viva SP', darkTile: true },
		url: 'https://agendavivasp.com.br',
		company: 'BNP Soluções',
		stack: ['TypeScript', 'Next.js', 'Ant Design'],
		description: [
			'O Agenda Viva SP é um sistema financiado pela Secretaria de Cultura do Governo de São Paulo, projetado para reunir um extenso calendário de eventos — culturais, esportivos e outros — em todo o estado.',
			'A plataforma centraliza o acesso a informações sobre atividades públicas e privadas.',
		],
		partners: [BNP],
	},
	{
		id: 'proac',
		name: 'Proac',
		summary: 'Programa de Ação Cultural do Estado',
		tagline: 'Sistema de inscrições do Programa de Ação Cultural do Estado de São Paulo.',
		category: 'gov',
		status: 'prod',
		logo: { src: logo('gov-sp.png'), alt: 'Brasão do Governo de SP' },
		url: 'https://sistemaproac.sp.gov.br',
		company: 'BNP Soluções',
		stack: ['TypeScript', 'Node.js', 'Angular', 'Ng Ant Design'],
		description: [
			'Projeto financiado pela Secretaria de Cultura do Governo do Estado de São Paulo.',
			'O Programa de Ação Cultural (Proac) é a legislação de incentivo à cultura do estado, criada em 2006 pela Lei nº 12.268/2006. O Proac Expresso substituiu o antigo sistema de inscrições públicas ao incentivo cultural.',
		],
		partners: [{ ...BNP, job: 'Desenvolvimento de infra, back-end e front-end.' }],
		images: [
			{ title: 'Login', url: 'https://i.imgur.com/2JwFZ9P.png' },
			{ title: 'Registrar-se', url: 'https://i.imgur.com/n6oWV7M.png' },
			{ title: 'Registrar-se (e-mail válido)', url: 'https://i.imgur.com/phFM1kJ.png' },
			{ title: 'Registrar-se (e-mail já cadastrado)', url: 'https://i.imgur.com/qlLGncI.png' },
			{ title: 'Esqueci minha senha', url: 'https://i.imgur.com/0pmMFd9.png' },
			{ title: 'Painel inicial', url: 'https://i.imgur.com/3n1Y9SF.png' },
			{ title: 'Meus projetos', url: 'https://i.imgur.com/k1Q3nA2.png' },
			{ title: 'Meus projetos (vazio)', url: 'https://i.imgur.com/NfPjFvp.png' },
			{ title: 'Meus proponentes', url: 'https://i.imgur.com/qQ4P6CB.png' },
			{ title: 'Criar ou editar proponente', url: 'https://i.imgur.com/OJZeGXI.png' },
			{ title: 'Criar ou buscar cooperativa', url: 'https://i.imgur.com/GpDL5Sy.png' },
			{ title: 'Lista de editais', url: 'https://i.imgur.com/l8uXNtL.png' },
			{ title: 'Descrição do edital (modalidades)', url: 'https://i.imgur.com/Ch2P4FX.png' },
			{ title: 'Inscrição no edital', url: 'https://i.imgur.com/H4WJjej.png' },
		],
	},
	{
		id: 'lpg-sp-gov',
		name: 'Lei Paulo Gustavo · SP',
		summary: 'Inscrições estaduais da LPG',
		tagline: 'Plataforma de inscrição de projetos culturais da Lei Paulo Gustavo no Estado de São Paulo.',
		category: 'gov',
		status: 'prod',
		logo: { src: logo('lpg.png'), alt: 'Logo Lei Paulo Gustavo' },
		url: 'https://leipaulogustavo.sp.gov.br',
		company: 'BNP Soluções',
		stack: ['TypeScript', 'Node.js', 'Angular', 'Ng Ant Design'],
		description: [
			'Projeto criado para a Secretaria de Cultura e Economia Criativa do Estado de São Paulo.',
			'O objetivo é oferecer uma plataforma para a inscrição de projetos culturais no incentivo da Lei Paulo Gustavo.',
		],
		partners: [BNP],
	},
	{
		id: 'smc-lpg-sp',
		name: 'Lei Paulo Gustavo · SMC',
		summary: 'Inscrições municipais da LPG',
		tagline: 'Plataforma de inscrição de projetos culturais da Lei Paulo Gustavo na cidade de São Paulo.',
		category: 'pref',
		status: 'prod',
		logo: { src: logo('lpg-smc.png'), alt: 'Logo Lei Paulo Gustavo SMC' },
		url: 'https://leipaulogustavo.prefeitura.sp.gov.br',
		company: 'BNP Soluções',
		stack: ['TypeScript', 'Node.js', 'Angular', 'Ng Ant Design'],
		description: [
			'Projeto criado para a Secretaria Municipal de Cultura de São Paulo.',
			'O objetivo é oferecer uma plataforma para a inscrição de projetos culturais no incentivo da Lei Paulo Gustavo.',
		],
		partners: [BNP],
	},
	{
		id: 'smc',
		name: 'Capac / SisContrat',
		summary: 'Gestão de contratos da SMC',
		tagline: 'Sistema de gestão de contratos da Secretaria Municipal de Cultura de São Paulo.',
		category: 'pref',
		status: 'dev',
		logo: { src: logo('prefeitura-sp.png'), alt: 'Brasão da cidade de São Paulo' },
		company: 'BNP Soluções',
		stack: ['TypeScript', 'Next.js'],
		description: ['Sistema criado para a gestão de contratos da Secretaria Municipal de Cultura de São Paulo.'],
		partners: [
			{
				name: 'Alexandre Hideki Siroma',
				url: 'https://github.com/Hidekih',
				job: 'Desenvolvimento conjunto do front-end.',
			},
			{ ...BNP, job: 'Desenvolvimento de infra e back-end.' },
		],
	},
	{
		id: 'exreality',
		name: 'ExReality',
		summary: 'Teatro online interativo (PWA)',
		tagline: 'Peça de teatro online e interativa, criada durante a pandemia de 2020.',
		category: 'cli',
		status: 'off',
		archived: true,
		logo: { src: logo('live.png'), alt: 'Logo ExReality' },
		stack: ['React', 'PWA', 'Styled Components'],
		description: [
			'O ExReality foi criado para a apresentação de uma peça de teatro online durante a pandemia de 2020. O público tinha acesso 24 horas por dia e interagia com os atores por chat e enquetes, com impacto direto na apresentação.',
			'O site podia ser instalado como aplicativo (PWA) no desktop e no celular, com notificações sobre os eventos da peça. Saiu do ar em dezembro de 2020.',
		],
		partners: [{ ...BNP, job: 'Desenvolvimento de infra e back-end em Node.js.' }],
		images: [
			{ title: 'Login', url: 'https://i.imgur.com/hjzitqQ.png' },
			{ title: 'Esqueci minha senha', url: 'https://i.imgur.com/uj6ZRSj.png' },
			{ title: 'Pré-cadastro', url: 'https://i.imgur.com/FDyP3yA.png' },
			{ title: 'Cadastro', url: 'https://i.imgur.com/9hm4QXd.png' },
			{ title: 'Painel principal', url: 'https://i.imgur.com/pw2h2rr.png' },
			{ title: 'Painel principal', url: 'https://i.imgur.com/zG1nmGp.png' },
			{ title: 'Painel principal', url: 'https://i.imgur.com/UVeMdlJ.png' },
			{ title: 'Configurações do usuário', url: 'https://i.imgur.com/7YkA9fY.png' },
		],
	},
	{
		id: 'devian-bot',
		name: 'Devian Bot',
		summary: 'Bot de Discord com painel web',
		tagline: 'Bot de Discord em Node.js com um painel web para configurar servidores.',
		category: 'pes',
		status: 'dev',
		archived: true,
		logo: { src: logo('devian.png'), alt: 'Logo Devian' },
		url: 'https://devian.johncovv.com',
		github: 'https://github.com/johncovv/devian/',
		design: {
			type: 'Figma',
			url: 'https://www.figma.com/file/tOYHJHpGJ9s4vBL6sqbRnG/Devian-Frontend?node-id=1%3A21',
		},
		stack: ['React', 'Node.js', 'Styled Components'],
		description: [
			'Projeto pessoal, criado inicialmente para aprender a desenvolver um bot para Discord em Node.js.',
			'Depois dos comandos básicos, ganhou um painel web em que os administradores de servidores configuram o bot com facilidade.',
		],
		images: [
			{ title: 'Site com menus fechados', url: 'https://i.imgur.com/BBHW1TL.png' },
			{ title: 'Site com menus abertos', url: 'https://i.imgur.com/otW2X59.png' },
			{ title: 'Painel de convite', url: 'https://i.imgur.com/QzUrDFu.png' },
			{ title: 'Menu de grupos de comandos', url: 'https://i.imgur.com/nTWj6uC.png' },
			{ title: 'Saída no terminal', url: 'https://i.imgur.com/4Tvscnq.png' },
		],
	},
	{
		id: 'mp-auto',
		name: 'Mp Auto',
		summary: 'Vitrine de veículos',
		tagline: 'Vitrine de veículos para uma concessionária de Cotia, SP.',
		category: 'cli',
		status: 'prod',
		archived: true,
		logo: { src: logo('mp-auto.png'), alt: 'Logo Mp Auto' },
		url: 'https://mpauto.com.br',
		stack: ['HTML', 'SCSS', 'JavaScript'],
		description: [
			'Plataforma de apresentação dos veículos da concessionária Mp Auto, em Cotia, SP.',
			'Tem pesquisa com filtros, galeria de fotos em carrossel e geração de panfleto do veículo para download.',
		],
		partners: [{ name: 'Lucas Nicolau', url: 'https://ndev.cf/', job: 'Back-end em PHP.' }],
		images: [
			{ title: 'Home', url: 'https://i.imgur.com/n3i8Zop.png' },
			{ title: 'Detalhes do veículo', url: 'https://i.imgur.com/GGqbcBA.png' },
			{ title: 'Pesquisa de veículos', url: 'https://i.imgur.com/dZgd4Fb.png' },
			{ title: 'Estoque', url: 'https://i.imgur.com/RFQFyRm.png' },
			{ title: 'Notícias', url: 'https://i.imgur.com/i0aVEXU.png' },
			{ title: 'Notícia aberta', url: 'https://i.imgur.com/QY0fu8m.png' },
		],
	},
];

export const getProject = (id: string) => projects.find((p) => p.id === id);

export const nextProject = (id: string) => {
	const visible = projects.filter((p) => !p.archived);
	const i = visible.findIndex((p) => p.id === id);
	return i === -1 ? visible[0] : visible[(i + 1) % visible.length];
};
