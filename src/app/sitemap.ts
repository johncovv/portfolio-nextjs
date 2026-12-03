import type { MetadataRoute } from 'next';

import { projects } from '@/data/projects';
import { site } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{ url: site.url, changeFrequency: 'monthly', priority: 1 },
		...projects.map((p) => ({
			url: `${site.url}/project/${p.id}`,
			changeFrequency: 'yearly' as const,
			priority: p.archived ? 0.3 : 0.7,
		})),
	];
}
