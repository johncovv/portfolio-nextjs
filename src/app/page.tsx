import Image from 'next/image';
import Link from 'next/link';

import { CopyEmailButton } from '@/components/CopyEmailButton';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';
import { ProjectList } from '@/components/ProjectList';
import { projects } from '@/data/projects';
import { aiPractices, site, socials, socialUrl, stack, timeline } from '@/data/site';
import styles from './page.module.css';

const jsonLd = {
	'@context': 'https://schema.org',
	'@type': 'Person',
	name: site.name,
	alternateName: site.alias,
	url: site.url,
	email: `mailto:${site.email}`,
	jobTitle: 'Tech Lead',
	description: site.description,
	address: {
		'@type': 'PostalAddress',
		addressLocality: 'São Bernardo do Campo',
		addressRegion: 'SP',
		addressCountry: 'BR',
	},
	worksFor: { '@type': 'Organization', name: 'BNP Soluções', url: 'https://www.bnpsolucoes.com.br/' },
	knowsAbout: [
		'TypeScript',
		'Python',
		'C#',
		'.NET',
		'React',
		'Next.js',
		'Angular',
		'Node.js',
		'Desenvolvimento assistido por IA',
	],
	sameAs: socials.map((s) => s.url),
};

export default function Home() {
	const featured = projects.find((p) => p.featured)!;

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
			/>

			<section className={`container ${styles.hero}`}>
				<h1 className={styles.name}>{site.name}</h1>
				<p className={styles.role}>
					{site.role} · {site.location}
				</p>
				<p className={styles.intro}>{site.intro}</p>
				<div className={styles.ctas}>
					<a href="#contato" className={styles.primary}>
						Entrar em contato
					</a>
					<CopyEmailButton email={site.email} className={styles.secondary} />
					<a href={socialUrl('GitHub')} aria-label="GitHub" className={styles.icon} target="_blank" rel="noopener">
						<GitHubIcon />
					</a>
					<a href={socialUrl('LinkedIn')} aria-label="LinkedIn" className={styles.icon} target="_blank" rel="noopener">
						<LinkedInIcon />
					</a>
				</div>
			</section>

			<section className={`container ${styles.section}`} aria-labelledby="destaque">
				<h2 id="destaque" className={styles.label}>
					Em destaque
				</h2>
				<div className={styles.card}>
					<div className={styles.cardHead}>
						<div className={styles.cardTitle}>
							<Image src={featured.logo.src} alt={featured.logo.alt} width={48} height={48} />
							<div>
								<div className={styles.cardName}>{featured.name}</div>
								<div className={styles.muted}>Plataforma de gestão de fomento cultural</div>
							</div>
						</div>
						<Link href={`/project/${featured.id}`} className={styles.small}>
							Ver estudo de caso ↗
						</Link>
					</div>
					<p className={styles.cardText}>
						O núcleo por trás dos principais sistemas de fomento cultural do país — das inscrições de projetos à
						prestação de contas.
					</p>
					<div className={styles.chips}>
						{[
							'Inscrições',
							'Análise de documentação',
							'Avaliação',
							'Ranking',
							'Contratação e assinatura digital',
							'Recursos',
							'Prestação de contas',
						].map((c) => (
							<span key={c} className={styles.chip}>
								{c}
							</span>
						))}
					</div>
					<div className={styles.usedBy}>
						<div className={`mono ${styles.caption}`}>Em uso por</div>
						<div className={styles.usedByList}>
							{[
								'Proac · Governo de SP',
								'Lei Paulo Gustavo · Estado de SP',
								'Lei Paulo Gustavo · Prefeitura de SP',
								'Editais APAA',
								'Porta de Entrada · Prefeitura de SP',
							].map((c) => (
								<span key={c}>{c}</span>
							))}
						</div>
					</div>
				</div>
			</section>

			<section id="projetos" className={`container ${styles.section}`}>
				<ProjectList projects={projects} />
			</section>

			<section id="experiencia" className={`container ${styles.section}`} aria-labelledby="experiencia-titulo">
				<h2 id="experiencia-titulo" className={styles.label}>
					Experiência
				</h2>
				<ol className={styles.timeline}>
					{timeline.map((item) => (
						<li key={item.title} className={styles.timelineItem}>
							<div className={`mono ${styles.when}`}>{item.when}</div>
							<div className={styles.timelineBody}>
								<div className={styles.itemTitle}>{item.title}</div>
								<div className={styles.itemText}>{item.text}</div>
							</div>
						</li>
					))}
				</ol>
			</section>

			<section id="ia" className={`container ${styles.section}`} aria-labelledby="ia-titulo">
				<h2 id="ia-titulo" className={styles.label} style={{ marginBottom: 8 }}>
					Desenvolvimento com IA
				</h2>
				<p className={styles.text}>{aiPractices.intro}</p>
				<ol className={styles.practices}>
					{aiPractices.items.map((p, i) => (
						<li key={p.title} className={styles.practice}>
							<div className={`mono ${styles.index}`}>{String(i + 1).padStart(2, '0')}</div>
							<div>
								<div className={styles.itemTitle}>{p.title}</div>
								<div className={styles.itemText}>{p.text}</div>
							</div>
						</li>
					))}
				</ol>
				<p className={styles.tools}>Ferramentas: {aiPractices.tools}</p>
			</section>

			<section id="stack" className={`container ${styles.section}`} aria-labelledby="stack-titulo">
				<h2 id="stack-titulo" className={styles.label} style={{ marginBottom: 24 }}>
					Stack
				</h2>
				<div className={styles.stack}>
					{stack.map((g) => (
						<div key={g.group}>
							<div className={`mono ${styles.caption}`}>{g.group}</div>
							<ul className={styles.stackList}>
								{g.items.map((i) => (
									<li key={i}>{i}</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</section>

			<section id="contato" className={`container ${styles.section}`}>
				<div className={styles.contact}>
					<div>
						<h2 className={styles.contactTitle}>Vamos conversar</h2>
						<p className={styles.contactText}>
							Projetos, vagas ou uma troca de ideias — respondo por e-mail ou LinkedIn.
						</p>
					</div>
					<div>
						<a href={`mailto:${site.email}`} className={styles.email}>
							{site.email}
						</a>
						<div className={styles.socials}>
							{socials.map((s) => (
								<a key={s.name} href={s.url} target="_blank" rel="noopener">
									{s.name}
								</a>
							))}
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
