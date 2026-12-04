import { getProjects } from '@/data/projects';
import { getSiteContent, site, socials } from '@/data/site';

export const dynamic = 'force-static';

/** Plain-text summary for AI search engines (llmstxt.org). */
export function GET() {
	const c = getSiteContent('en');
	const projects = getProjects('en').filter((p) => !p.archived);
	const body = [
		`# ${site.name}`,
		'',
		`> ${c.description}`,
		'',
		c.intro,
		'',
		'## Projects',
		...projects.map((p) => `- [${p.name}](${site.url}/en/project/${p.id}): ${p.tagline}`),
		'',
		'## Experience',
		...c.timeline.map((t) => `- ${t.when}: ${t.title}. ${t.text}`),
		'',
		'## Links',
		`- [Português](${site.url}/pt)`,
		...socials.map((s) => `- [${s.name}](${s.url})`),
		'',
	].join('\n');
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
