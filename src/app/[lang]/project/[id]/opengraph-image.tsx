import { getProject } from '@/data/projects';
import { site } from '@/data/site';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/ui';
import { ogSize, publicDataUri, renderOg } from '@/lib/og';

type Params = { lang: Locale; id: string };

export async function generateImageMetadata({ params }: { params: Params | Promise<Params> }) {
	const { lang, id } = await params;
	const project = id && lang ? getProject(id, lang) : undefined;
	return [
		{
			id: 'card',
			alt: project ? `${project.name} — ${project.tagline}` : site.name,
			size: ogSize,
			contentType: 'image/png',
		},
	];
}

export default async function Image({ params }: { params: Promise<Params> }) {
	const { lang, id } = await params;
	const project = getProject(id, lang)!;
	const t = getDictionary(lang);
	return renderOg({
		title: project.name,
		subtitle: project.tagline,
		eyebrow: `${t.project.og} · ${t.status[project.status]}`,
		logo: project.logo.src && (await publicDataUri(project.logo.src)),
		chips: project.role ? [project.role, ...(project.stack ?? [])] : project.stack,
		footer: `${site.name} · ${site.role}`,
	});
}
