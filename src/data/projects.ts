import type { StaticImageData } from 'next/image';

import type { L, Locale } from '@/i18n/config';
import faseProEntry from '@/assets/projects/fase-pro/entrada.webp';
import faseProHome from '@/assets/projects/fase-pro/inicio.webp';
import faseProMobile from '@/assets/projects/fase-pro/celular.webp';
import faseProProposal from '@/assets/projects/fase-pro/proposta.webp';
import proac01 from '@/assets/projects/proac/01.webp';
import proac02 from '@/assets/projects/proac/02.webp';
import proac03 from '@/assets/projects/proac/03.webp';
import proac04 from '@/assets/projects/proac/04.webp';
import proac05 from '@/assets/projects/proac/05.webp';
import proac06 from '@/assets/projects/proac/06.webp';
import proac07 from '@/assets/projects/proac/07.webp';
import proac08 from '@/assets/projects/proac/08.webp';
import proac09 from '@/assets/projects/proac/09.webp';
import proac10 from '@/assets/projects/proac/10.webp';
import proac11 from '@/assets/projects/proac/11.webp';
import proac12 from '@/assets/projects/proac/12.webp';
import proac13 from '@/assets/projects/proac/13.webp';
import proac14 from '@/assets/projects/proac/14.webp';
import exreality01 from '@/assets/projects/exreality/01.webp';
import exreality02 from '@/assets/projects/exreality/02.webp';
import exreality03 from '@/assets/projects/exreality/03.webp';
import exreality04 from '@/assets/projects/exreality/04.webp';
import exreality05 from '@/assets/projects/exreality/05.webp';
import exreality06 from '@/assets/projects/exreality/06.webp';
import exreality07 from '@/assets/projects/exreality/07.webp';
import exreality08 from '@/assets/projects/exreality/08.webp';
import mpAuto01 from '@/assets/projects/mp-auto/01.webp';
import mpAuto02 from '@/assets/projects/mp-auto/02.webp';
import mpAuto03 from '@/assets/projects/mp-auto/03.webp';
import mpAuto04 from '@/assets/projects/mp-auto/04.webp';
import mpAuto05 from '@/assets/projects/mp-auto/05.webp';
import mpAuto06 from '@/assets/projects/mp-auto/06.webp';

export type ProjectCategory = 'produto' | 'gov' | 'pref' | 'cli';
export type ProjectStatus = 'prod' | 'dev' | 'off';

interface ProjectSource {
	id: string;
	name: string;
	/** One line, shown in lists. */
	summary: L;
	/** Subtitle on the project page. */
	tagline: L;
	category: ProjectCategory;
	status: ProjectStatus;
	/** Older work, hidden behind "show older projects". */
	archived?: boolean;
	featured?: boolean;
	logo: { src?: string; alt: string; darkTile?: boolean };
	url?: string;
	github?: string;
	company?: L;
	role?: L;
	stack?: string[];
	description: L<string[]>;
	features?: L<string[]>;
	highlights?: L<string[]>;
	usedBy?: Array<{ name: L; url: string; logo?: string; alt: string }>;
	images?: Array<{ src: StaticImageData; title: L }>;
	partners?: Array<{ name: string; url: string; job?: L }>;
}

export interface Project {
	id: string;
	name: string;
	summary: string;
	tagline: string;
	category: ProjectCategory;
	status: ProjectStatus;
	archived?: boolean;
	featured?: boolean;
	logo: ProjectSource['logo'];
	url?: string;
	github?: string;
	company?: string;
	role?: string;
	stack?: string[];
	description: string[];
	features?: string[];
	highlights?: string[];
	usedBy?: Array<{ name: string; url: string; logo?: string; alt: string }>;
	images?: Array<{ src: StaticImageData; title: string }>;
	partners?: Array<{ name: string; url: string; job?: string }>;
}

export const categoryKeys = ['all', 'produto', 'gov', 'pref', 'cli'] as const;

const BNP = { name: 'BNP Soluções em TI', url: 'https://www.bnpsolucoes.com.br/' };
const BNP_COMPANY: L = { pt: 'BNP Soluções em TI', en: 'BNP Soluções em TI' };
const logo = (file: string) => `/assets/logos/${file}`;
const shot = (src: StaticImageData, pt: string, en = pt) => ({ src, title: { pt, en } });

const sources: ProjectSource[] = [
	{
		id: 'fase-pro',
		name: 'Fase Pro',
		summary: {
			pt: 'Gestão de editais, da inscrição à prestação de contas',
			en: 'Public funding calls, from application to final report',
		},
		tagline: {
			pt: 'Gestão completa de editais públicos de fomento, com IA na conferência de documentos.',
			en: 'End-to-end management of public funding calls, with AI-assisted document checks.',
		},
		category: 'produto',
		status: 'prod',
		featured: true,
		logo: { src: logo('fase-pro.svg'), alt: 'Fase Pro' },
		url: 'https://fase.pro/',
		company: { pt: 'Produto · BNP Soluções em TI', en: 'Product · BNP Soluções em TI' },
		role: { pt: 'Desenvolvedor principal', en: 'Lead developer' },
		stack: ['C#', '.NET', 'TypeScript', 'Next.js', 'React', 'PostgreSQL', 'Redis', 'Kubernetes'],
		description: {
			pt: [
				'O Fase Pro é a nova geração do Fase. Ele foi pensado para órgãos públicos, principalmente prefeituras, gerirem editais de fomento do começo ao fim em um só lugar, sem planilhas e com cada etapa registrada.',
				'As etapas se ajustam ao instrumento do edital, como premiação, bolsa, termo de execução ou termo de colaboração. A IA lê o edital para sugerir uma configuração inicial e ajuda a conferir a originalidade das propostas, a autenticidade de documentos e a prestação de contas. A decisão final é sempre da equipe.',
				'O mesmo sistema atende editais de cultura, esporte, educação e indústria, porque o que muda entre eles é a base legal, e não as etapas.',
			],
			en: [
				'Fase Pro is the next generation of Fase. It was built for public bodies, mostly city governments, to run funding calls from start to finish in one place, without spreadsheets and with every step on record.',
				'Stages adapt to the type of call, such as awards, grants or partnership agreements. AI reads the call to suggest an initial setup and helps check proposal originality, document authenticity and final financial reports. The final decision always stays with the team.',
				'The same system serves calls for culture, sports, education and industry, since what changes between them is the legal basis, not the stages.',
			],
		},
		features: {
			pt: [
				'Inscrição com formulário configurável',
				'Habilitação',
				'Avaliação',
				'Ranking',
				'Recurso',
				'Contratação',
				'Execução',
				'Prestação de contas',
			],
			en: [
				'Applications with configurable forms',
				'Eligibility review',
				'Evaluation',
				'Ranking',
				'Appeals',
				'Contracting',
				'Execution',
				'Final reporting',
			],
		},
		highlights: {
			pt: [
				'IA na conferência de documentos, com decisão sempre humana',
				'Ambiente de ensaio para simular o edital antes de publicar',
				'Mapa de alcance territorial das propostas e beneficiários',
				'Trilha de auditoria com atas e pareceres versionados',
				'Avisos automáticos de prazos',
				'Transparência por padrão e sigilo de dados sensíveis (LGPD)',
				'Desenhado para as diretrizes de acessibilidade WCAG 2.2 AA',
			],
			en: [
				'AI-assisted document checks, with decisions always made by people',
				'A rehearsal environment to simulate a call before publishing it',
				'A map of the territorial reach of proposals and beneficiaries',
				'Audit trail with versioned minutes and reviews',
				'Automatic deadline reminders',
				'Transparent by default, with sensitive data protected (LGPD)',
				'Designed for WCAG 2.2 AA accessibility guidelines',
			],
		},
		images: [
			shot(faseProEntry, 'Entrada do portal do agente cultural', 'Applicant portal sign-in'),
			shot(
				faseProHome,
				'Início do agente cultural, com propostas e editais em destaque',
				'Applicant home, with proposals and featured calls',
			),
			shot(faseProProposal, 'Central da proposta enviada', 'Submitted proposal overview'),
			shot(faseProMobile, 'Início do agente cultural no celular', 'Applicant home on mobile'),
		],
		partners: [BNP],
	},
	{
		id: 'fase',
		name: 'Fase',
		summary: { pt: 'Gestão de fomento cultural', en: 'Cultural funding management' },
		tagline: {
			pt: 'Plataforma de gestão de fomento cultural, do edital à prestação de contas.',
			en: 'A cultural funding management platform, from the call to the final report.',
		},
		category: 'produto',
		status: 'prod',
		logo: { alt: 'Fase' },
		company: { pt: 'Produto · BNP Soluções em TI', en: 'Product · BNP Soluções em TI' },
		stack: ['TypeScript'],
		description: {
			pt: [
				'O Fase é o núcleo por trás dos principais sistemas de gestão de fomento cultural do país, usado por órgãos públicos e privados.',
				'Ele cobre o ciclo inteiro de um edital, da inscrição de projetos à prestação de contas, incluindo contratação com assinatura manual ou digital e gestão de recursos. Hoje o produto continua no Fase Pro.',
			],
			en: [
				'Fase is the core behind some of the main cultural funding systems in Brazil, used by public and private organisations.',
				'It covers the whole life of a funding call, from project applications to the final report, including contracting with handwritten or digital signatures and appeals. The product has since evolved into Fase Pro.',
			],
		},
		features: {
			pt: [
				'Inscrição de projetos',
				'Análise de documentação',
				'Avaliação de projetos',
				'Ranqueamento',
				'Contratação com assinatura manual ou digital',
				'Recursos e complementos',
				'Prestação de contas',
			],
			en: [
				'Project applications',
				'Document review',
				'Project evaluation',
				'Ranking',
				'Contracting with handwritten or digital signature',
				'Appeals and additions',
				'Final reporting',
			],
		},
		usedBy: [
			{
				name: { pt: 'Proac Editais e Proac ICMS', en: 'Proac Editais and Proac ICMS' },
				url: 'https://sistemaproac.sp.gov.br',
				logo: logo('gov-sp.png'),
				alt: 'Brasão do Governo de SP',
			},
			{
				name: { pt: 'Lei Paulo Gustavo · Estado de SP', en: 'Lei Paulo Gustavo · São Paulo State' },
				url: 'https://leipaulogustavo.sp.gov.br/',
				logo: logo('lpg.png'),
				alt: 'Lei Paulo Gustavo',
			},
			{
				name: { pt: 'Lei Paulo Gustavo · Prefeitura de SP', en: 'Lei Paulo Gustavo · São Paulo City' },
				url: 'https://leipaulogustavo.prefeitura.sp.gov.br/',
				logo: logo('lpg-smc.png'),
				alt: 'Lei Paulo Gustavo SMC',
			},
			{
				name: { pt: 'Porta de Entrada · Prefeitura de SP', en: 'Porta de Entrada · São Paulo City' },
				url: 'https://portadeentrada.prefeitura.sp.gov.br/',
				logo: logo('prefeitura-sp.png'),
				alt: 'Brasão da cidade de São Paulo',
			},
			{
				name: { pt: 'Sistema de editais da APAA', en: 'APAA funding calls' },
				url: 'https://editaisapaa.org.br/',
				alt: 'APAA',
			},
		],
		partners: [BNP],
	},
	{
		id: 'agenda-viva',
		name: 'Agenda Viva SP',
		summary: { pt: 'Calendário de eventos do Estado de SP', en: 'Events calendar for São Paulo State' },
		tagline: {
			pt: 'Calendário centralizado de eventos culturais e esportivos de todo o estado de São Paulo.',
			en: 'A central calendar of cultural and sports events across São Paulo State.',
		},
		category: 'gov',
		status: 'prod',
		logo: { src: logo('viva-sp.svg'), alt: 'Agenda Viva SP', darkTile: true },
		url: 'https://agendavivasp.com.br',
		company: BNP_COMPANY,
		stack: ['TypeScript', 'Next.js', 'Ant Design'],
		description: {
			pt: [
				'O Agenda Viva SP é um sistema financiado pela Secretaria de Cultura do Governo de São Paulo, projetado para reunir um extenso calendário de eventos culturais, esportivos e de outros tipos em todo o estado.',
				'A plataforma centraliza o acesso a informações sobre atividades públicas e privadas.',
			],
			en: [
				'Agenda Viva SP is funded by the São Paulo State Department of Culture and brings together a large calendar of cultural, sports and other events across the state.',
				'The platform gives a single place to find information about public and private activities.',
			],
		},
		partners: [BNP],
	},
	{
		id: 'proac',
		name: 'Proac',
		summary: { pt: 'Programa de Ação Cultural do Estado', en: 'São Paulo State cultural funding programme' },
		tagline: {
			pt: 'Sistema de inscrições do Programa de Ação Cultural do Estado de São Paulo.',
			en: "The application system for São Paulo State's Cultural Action Programme.",
		},
		category: 'gov',
		status: 'prod',
		logo: { src: logo('gov-sp.png'), alt: 'Brasão do Governo de SP' },
		url: 'https://sistemaproac.sp.gov.br',
		company: BNP_COMPANY,
		stack: ['TypeScript', 'Node.js', 'Angular', 'Ng Ant Design'],
		description: {
			pt: [
				'Projeto financiado pela Secretaria de Cultura do Governo do Estado de São Paulo.',
				'O Programa de Ação Cultural (Proac) é a legislação de incentivo à cultura do estado, criada em 2006 pela Lei nº 12.268/2006. O Proac Expresso substituiu o antigo sistema de inscrições públicas ao incentivo cultural.',
			],
			en: [
				'A project funded by the São Paulo State Department of Culture.',
				"The Cultural Action Programme (Proac) is the state's cultural incentive law, created in 2006 (Law 12,268/2006). Proac Expresso replaced the old public application system for cultural incentives.",
			],
		},
		partners: [
			{
				...BNP,
				job: { pt: 'Desenvolvimento de infra, back-end e front-end.', en: 'Infrastructure, back-end and front-end.' },
			},
		],
		images: [
			shot(proac01, 'Login'),
			shot(proac02, 'Registrar-se', 'Sign up'),
			shot(proac03, 'Registrar-se (e-mail válido)', 'Sign up (valid e-mail)'),
			shot(proac04, 'Registrar-se (e-mail já cadastrado)', 'Sign up (e-mail already registered)'),
			shot(proac05, 'Esqueci minha senha', 'Forgot password'),
			shot(proac06, 'Painel inicial', 'Dashboard'),
			shot(proac07, 'Meus projetos', 'My projects'),
			shot(proac08, 'Meus projetos (vazio)', 'My projects (empty)'),
			shot(proac09, 'Meus proponentes', 'My applicants'),
			shot(proac10, 'Criar ou editar proponente', 'Create or edit applicant'),
			shot(proac11, 'Criar ou buscar cooperativa', 'Create or find a cooperative'),
			shot(proac12, 'Lista de editais', 'Funding calls'),
			shot(proac13, 'Descrição do edital (modalidades)', 'Call details (categories)'),
			shot(proac14, 'Inscrição no edital', 'Applying to a call'),
		],
	},
	{
		id: 'lpg-sp-gov',
		name: 'Lei Paulo Gustavo · SP',
		summary: { pt: 'Inscrições estaduais da LPG', en: 'State applications for the LPG' },
		tagline: {
			pt: 'Plataforma de inscrição de projetos culturais da Lei Paulo Gustavo no Estado de São Paulo.',
			en: 'Application platform for cultural projects under the Lei Paulo Gustavo in São Paulo State.',
		},
		category: 'gov',
		status: 'prod',
		logo: { src: logo('lpg.png'), alt: 'Lei Paulo Gustavo' },
		url: 'https://leipaulogustavo.sp.gov.br',
		company: BNP_COMPANY,
		stack: ['TypeScript', 'Node.js', 'Angular', 'Ng Ant Design'],
		description: {
			pt: [
				'Projeto criado para a Secretaria de Cultura e Economia Criativa do Estado de São Paulo.',
				'O objetivo é oferecer uma plataforma para a inscrição de projetos culturais no incentivo da Lei Paulo Gustavo.',
			],
			en: [
				'Built for the São Paulo State Department of Culture and Creative Economy.',
				'It provides a platform for cultural projects to apply for funding under the Lei Paulo Gustavo.',
			],
		},
		partners: [BNP],
	},
	{
		id: 'smc-lpg-sp',
		name: 'Lei Paulo Gustavo · SMC',
		summary: { pt: 'Inscrições municipais da LPG', en: 'City applications for the LPG' },
		tagline: {
			pt: 'Plataforma de inscrição de projetos culturais da Lei Paulo Gustavo na cidade de São Paulo.',
			en: 'Application platform for cultural projects under the Lei Paulo Gustavo in the city of São Paulo.',
		},
		category: 'pref',
		status: 'prod',
		logo: { src: logo('lpg-smc.png'), alt: 'Lei Paulo Gustavo SMC' },
		url: 'https://leipaulogustavo.prefeitura.sp.gov.br',
		company: BNP_COMPANY,
		stack: ['TypeScript', 'Node.js', 'Angular', 'Ng Ant Design'],
		description: {
			pt: [
				'Projeto criado para a Secretaria Municipal de Cultura de São Paulo.',
				'O objetivo é oferecer uma plataforma para a inscrição de projetos culturais no incentivo da Lei Paulo Gustavo.',
			],
			en: [
				'Built for the São Paulo City Department of Culture.',
				'It provides a platform for cultural projects to apply for funding under the Lei Paulo Gustavo.',
			],
		},
		partners: [BNP],
	},
	{
		id: 'smc',
		name: 'Capac / SisContrat',
		summary: { pt: 'Gestão de contratos da SMC', en: 'Contract management for the SMC' },
		tagline: {
			pt: 'Sistema de gestão de contratos da Secretaria Municipal de Cultura de São Paulo.',
			en: 'Contract management system for the São Paulo City Department of Culture.',
		},
		category: 'pref',
		status: 'prod',
		logo: { src: logo('prefeitura-sp.png'), alt: 'Brasão da cidade de São Paulo' },
		company: BNP_COMPANY,
		stack: ['TypeScript', 'Next.js'],
		description: {
			pt: ['Sistema criado para a gestão de contratos da Secretaria Municipal de Cultura de São Paulo.'],
			en: ['A system for managing the contracts of the São Paulo City Department of Culture.'],
		},
		partners: [
			{
				name: 'Alexandre Hideki Siroma',
				url: 'https://github.com/Hidekih',
				job: { pt: 'Desenvolvimento conjunto do front-end.', en: 'Co-developed the front-end.' },
			},
			{ ...BNP, job: { pt: 'Desenvolvimento de infra e back-end.', en: 'Infrastructure and back-end.' } },
		],
	},
	{
		id: 'exreality',
		name: 'ExReality',
		summary: { pt: 'Teatro online interativo (PWA)', en: 'Interactive online theatre (PWA)' },
		tagline: {
			pt: 'Peça de teatro online e interativa, criada durante a pandemia de 2020.',
			en: 'An interactive online theatre play, created during the 2020 pandemic.',
		},
		category: 'cli',
		status: 'off',
		archived: true,
		logo: { src: logo('live.png'), alt: 'ExReality' },
		stack: ['React', 'PWA', 'Styled Components'],
		description: {
			pt: [
				'O ExReality foi criado para a apresentação de uma peça de teatro online durante a pandemia de 2020. O público tinha acesso 24 horas por dia e interagia com os atores por chat e enquetes, com impacto direto na apresentação.',
				'O site podia ser instalado como aplicativo (PWA) no desktop e no celular, com notificações sobre os eventos da peça. Saiu do ar em dezembro de 2020.',
			],
			en: [
				'ExReality was built to stage an online theatre play during the 2020 pandemic. The audience had access 24 hours a day and talked to the actors through chat and polls that directly shaped the performance.',
				'The site could be installed as an app (PWA) on desktop and mobile, with notifications about events in the play. It went offline in December 2020.',
			],
		},
		partners: [
			{
				...BNP,
				job: { pt: 'Desenvolvimento de infra e back-end em Node.js.', en: 'Infrastructure and Node.js back-end.' },
			},
		],
		images: [
			shot(exreality01, 'Login'),
			shot(exreality02, 'Esqueci minha senha', 'Forgot password'),
			shot(exreality03, 'Pré-cadastro', 'Pre-registration'),
			shot(exreality04, 'Cadastro', 'Registration'),
			shot(exreality05, 'Painel principal', 'Main dashboard'),
			shot(exreality06, 'Painel principal', 'Main dashboard'),
			shot(exreality07, 'Painel principal', 'Main dashboard'),
			shot(exreality08, 'Configurações do usuário', 'User settings'),
		],
	},
	{
		id: 'mp-auto',
		name: 'Mp Auto',
		summary: { pt: 'Vitrine de veículos', en: 'Vehicle showcase' },
		tagline: {
			pt: 'Vitrine de veículos para uma concessionária de Cotia, SP.',
			en: 'A vehicle showcase for a car dealership in Cotia, Brazil.',
		},
		category: 'cli',
		status: 'prod',
		archived: true,
		logo: { src: logo('mp-auto.png'), alt: 'Mp Auto' },
		url: 'https://mpauto.com.br',
		stack: ['HTML', 'SCSS', 'JavaScript'],
		description: {
			pt: [
				'Plataforma de apresentação dos veículos da concessionária Mp Auto, em Cotia, SP.',
				'Tem pesquisa com filtros, galeria de fotos em carrossel e geração de panfleto do veículo para download.',
			],
			en: [
				'A platform showcasing the vehicles of the Mp Auto dealership in Cotia, Brazil.',
				'It has filtered search, a photo carousel and a downloadable flyer generated for each vehicle.',
			],
		},
		partners: [
			{ name: 'Lucas Nicolau', url: 'https://ndev.cf/', job: { pt: 'Back-end em PHP.', en: 'PHP back-end.' } },
		],
		images: [
			shot(mpAuto01, 'Home'),
			shot(mpAuto02, 'Detalhes do veículo', 'Vehicle details'),
			shot(mpAuto03, 'Pesquisa de veículos', 'Vehicle search'),
			shot(mpAuto04, 'Estoque', 'Inventory'),
			shot(mpAuto05, 'Notícias', 'News'),
			shot(mpAuto06, 'Notícia aberta', 'News article'),
		],
	},
];

function localize(p: ProjectSource, lang: Locale): Project {
	return {
		...p,
		summary: p.summary[lang],
		tagline: p.tagline[lang],
		company: p.company?.[lang],
		role: p.role?.[lang],
		description: p.description[lang],
		features: p.features?.[lang],
		highlights: p.highlights?.[lang],
		usedBy: p.usedBy?.map((u) => ({ ...u, name: u.name[lang] })),
		images: p.images?.map((i) => ({ src: i.src, title: i.title[lang] })),
		partners: p.partners?.map((x) => ({ ...x, job: x.job?.[lang] })),
	};
}

export const projectIds = sources.map((p) => p.id);

export const getProjects = (lang: Locale) => sources.map((p) => localize(p, lang));

export const getProject = (id: string, lang: Locale) => {
	const p = sources.find((x) => x.id === id);
	return p && localize(p, lang);
};

export const nextProject = (id: string, lang: Locale) => {
	const visible = sources.filter((p) => !p.archived);
	const i = visible.findIndex((p) => p.id === id);
	return localize(i === -1 ? visible[0] : visible[(i + 1) % visible.length], lang);
};

export const isArchived = (id: string) => !!sources.find((p) => p.id === id)?.archived;
