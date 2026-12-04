import type { L, Locale } from '@/i18n/config';

export const site = {
	url: 'https://johncovv.dev',
	name: 'Jonathas Oliveira',
	alias: 'johncovv',
	role: 'Tech Lead · Full Stack',
	firstYear: 2020,
	location: { pt: 'São Bernardo do Campo, SP', en: 'São Bernardo do Campo, Brazil' } as L,
	description: {
		pt: 'Tech lead e desenvolvedor full stack. Produtos web de ponta a ponta com TypeScript, Python e C#/.NET, com desenvolvimento assistido por IA.',
		en: 'Tech lead and full stack developer. End-to-end web products with TypeScript, Python and C#/.NET, using AI-assisted development.',
	} as L,
	intro: {
		pt: 'Sou desenvolvedor full stack desde 2018 e, desde 2024, atuo como tech lead — cuidando de arquitetura, padrões e da evolução técnica do time, sem deixar de construir produtos web de ponta a ponta com TypeScript, Python e C#/.NET. Gosto de transformar processos complexos em sistemas simples de usar. No dia a dia também uso IA para acelerar o desenvolvimento, sempre com padrões e revisão que mantêm a qualidade.',
		en: "I've been a full stack developer since 2018 and a tech lead since 2024 — looking after architecture, standards and the team's technical growth, while still building web products end to end with TypeScript, Python and C#/.NET. I like turning complex processes into systems that are simple to use. Day to day I also use AI to move faster, always with standards and review that keep quality high.",
	} as L,
};

export const socials = [
	{ name: 'LinkedIn', url: 'https://www.linkedin.com/in/johncovv/' },
	{ name: 'GitHub', url: 'https://github.com/johncovv' },
	{ name: 'Twitter', url: 'https://twitter.com/johncovv' },
	{ name: 'Discord', url: 'https://discord.com/users/426609168217276417' },
];

export const socialUrl = (name: string) => socials.find((s) => s.name === name)!.url;

const timeline: L<Array<{ when: string; title: string; text: string }>> = {
	pt: [
		{
			when: '2024 — hoje',
			title: 'Tech Lead · BNP Soluções em TI',
			text: 'Liderança técnica do time: arquitetura, padrões de código, revisão e entregas — incluindo a adoção de desenvolvimento assistido por IA com guardrails. Desenvolvedor principal do Fase Pro.',
		},
		{
			when: '2021 — 2024',
			title: 'Desenvolvedor Full Stack · BNP Soluções em TI',
			text: 'Produtos para governo e cultura, como o Fase, o Proac e as plataformas da Lei Paulo Gustavo, com React, Angular, Next.js e Node.js em TypeScript.',
		},
		{
			when: '2018 — 2021',
			title: 'Desenvolvedor Full Stack · Autônomo',
			text: 'Projetos sob demanda para clientes, como a vitrine de veículos da Mp Auto e o teatro online ExReality.',
		},
	],
	en: [
		{
			when: '2024 — now',
			title: 'Tech Lead · BNP Soluções em TI',
			text: 'Technical leadership of the team: architecture, code standards, review and delivery — including the rollout of AI-assisted development with guardrails. Lead developer of Fase Pro.',
		},
		{
			when: '2021 — 2024',
			title: 'Full Stack Developer · BNP Soluções em TI',
			text: 'Products for government and culture, such as Fase, Proac and the Lei Paulo Gustavo platforms, with React, Angular, Next.js and Node.js in TypeScript.',
		},
		{
			when: '2018 — 2021',
			title: 'Full Stack Developer · Freelance',
			text: 'Projects for clients, such as the Mp Auto vehicle showcase and the ExReality online theatre.',
		},
	],
};

const aiPractices: L<{ title: string; intro: string; items: Array<{ title: string; text: string }> }> = {
	pt: {
		title: 'Desenvolvimento com IA',
		intro: 'Também uso agentes de IA no dia a dia, com processo para manter velocidade e qualidade.',
		items: [
			{
				title: 'Padrões que o agente segue',
				text: 'Regras de projeto, convenções e contexto escritos para a IA, para o código gerado sair no padrão do time.',
			},
			{
				title: 'Guardrails antes do merge',
				text: 'Tipagem, testes, lint e revisão automatizada barram o que não está certo — a IA acelera, o processo garante.',
			},
			{
				title: 'Planejar, executar, revisar',
				text: 'Especificação e plano antes do código; tarefas pequenas e verificáveis, cada uma revisada.',
			},
			{
				title: 'Automação com IA',
				text: 'Agentes e integrações em Python e C#/.NET que tiram trabalho manual de processos de negócio.',
			},
		],
	},
	en: {
		title: 'AI-assisted development',
		intro: 'I also use AI agents every day, with a process that keeps both speed and quality.',
		items: [
			{
				title: 'Standards the agent follows',
				text: 'Project rules, conventions and context written for the AI, so generated code matches the team’s standards.',
			},
			{
				title: 'Guardrails before merge',
				text: 'Types, tests, lint and automated review stop what isn’t right — AI speeds things up, the process keeps them safe.',
			},
			{
				title: 'Plan, execute, review',
				text: 'Spec and plan before code; small, verifiable tasks, each one reviewed.',
			},
			{
				title: 'AI automation',
				text: 'Agents and integrations in Python and C#/.NET that remove manual work from business processes.',
			},
		],
	},
};

export const aiTools = 'Claude Code, OpenAI, Microsoft Foundry';

const stack: L<Array<{ group: string; items: string[] }>> = {
	pt: [
		{ group: 'Linguagens', items: ['TypeScript', 'Python', 'C#', 'JavaScript'] },
		{ group: 'Front-end', items: ['React', 'Next.js', 'Angular'] },
		{ group: 'Back-end', items: ['Node.js', '.NET', 'PostgreSQL', 'MongoDB'] },
		{ group: 'IA', items: ['Claude Code', 'OpenAI', 'Microsoft Foundry', 'Agentes e automações'] },
		{ group: 'Infra e ferramentas', items: ['Azure', 'AWS', 'DigitalOcean', 'Servidores VPS', 'Git · GitHub'] },
	],
	en: [
		{ group: 'Languages', items: ['TypeScript', 'Python', 'C#', 'JavaScript'] },
		{ group: 'Front-end', items: ['React', 'Next.js', 'Angular'] },
		{ group: 'Back-end', items: ['Node.js', '.NET', 'PostgreSQL', 'MongoDB'] },
		{ group: 'AI', items: ['Claude Code', 'OpenAI', 'Microsoft Foundry', 'Agents and automation'] },
		{ group: 'Infra and tools', items: ['Azure', 'AWS', 'DigitalOcean', 'VPS servers', 'Git · GitHub'] },
	],
};

export function getSiteContent(lang: Locale) {
	return {
		location: site.location[lang],
		description: site.description[lang],
		intro: site.intro[lang],
		timeline: timeline[lang],
		ai: aiPractices[lang],
		stack: stack[lang],
	};
}

export const skills = [
	'TypeScript',
	'Python',
	'C#',
	'.NET',
	'React',
	'Next.js',
	'Angular',
	'Node.js',
	'PostgreSQL',
	'MongoDB',
	'Azure',
	'AWS',
];
