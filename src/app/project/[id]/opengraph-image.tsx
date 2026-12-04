import { getProject, projects } from '@/data/projects';
import { publicDataUri, renderOg } from '@/lib/og';
import { site } from '@/data/site';

export const alt = `Projeto · ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
	return projects.map((p) => ({ id: p.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
	const project = getProject((await params).id)!;
	return renderOg({
		title: project.name,
		subtitle: project.tagline,
		logo: project.logo.src && (await publicDataUri(project.logo.src)),
		footer: site.name,
	});
}
