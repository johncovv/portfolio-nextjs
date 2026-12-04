export const site = {
	url: 'https://johncovv.dev',
	name: 'Jonathas Oliveira',
	alias: 'johncovv',
	role: 'Tech Lead · Full Stack',
	location: 'São Bernardo do Campo, SP',
	email: 'contact@johncovv.dev',
	description:
		'Tech lead e desenvolvedor full stack sênior. Produtos web de ponta a ponta com TypeScript, Python e C#/.NET, com desenvolvimento assistido por IA.',
	intro:
		'Sou desenvolvedor full stack desde 2018 e, desde 2024, atuo como tech lead — cuidando de arquitetura, padrões e da evolução técnica do time, sem deixar de construir produtos web de ponta a ponta com TypeScript, Python e C#/.NET. Gosto de transformar processos complexos em sistemas simples de usar. No dia a dia também uso IA para acelerar o desenvolvimento, sempre com padrões e revisão que mantêm a qualidade.',
	firstYear: 2020,
};

export const socials = [
	{ name: 'LinkedIn', url: 'https://www.linkedin.com/in/johncovv/' },
	{ name: 'GitHub', url: 'https://github.com/johncovv' },
	{ name: 'Twitter', url: 'https://twitter.com/johncovv' },
	{ name: 'Discord', url: 'https://discord.com/users/426609168217276417' },
];

export const socialUrl = (name: string) => socials.find((s) => s.name === name)!.url;

export const timeline = [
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
];

export const aiPractices = {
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
	tools: 'Claude Code, OpenAI, Microsoft Foundry',
};

export const stack = [
	{ group: 'Linguagens', items: ['TypeScript', 'Python', 'C#', 'JavaScript'] },
	{ group: 'Front-end', items: ['React', 'Next.js', 'Angular'] },
	{ group: 'Back-end', items: ['Node.js', '.NET', 'PostgreSQL', 'MongoDB'] },
	{ group: 'IA', items: ['Claude Code', 'OpenAI', 'Microsoft Foundry', 'Agentes e automações'] },
	{ group: 'Infra e ferramentas', items: ['Azure', 'AWS', 'DigitalOcean', 'Servidores VPS', 'Git · GitHub'] },
];
