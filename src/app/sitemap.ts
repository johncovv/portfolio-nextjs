import type { MetadataRoute } from 'next';

import { isArchived, projectIds } from '@/data/projects';
import { site } from '@/data/site';
import { locales } from '@/i18n/config';

const entry = (path: string, priority: number): MetadataRoute.Sitemap =>
	locales.map((lang) => ({
		url: `${site.url}/${lang}${path}`,
		lastModified: new Date(),
		changeFrequency: 'monthly',
		priority,
		alternates: {
			languages: Object.fromEntries(locales.map((l) => [l === 'pt' ? 'pt-BR' : l, `${site.url}/${l}${path}`])),
		},
	}));

export default function sitemap(): MetadataRoute.Sitemap {
	return [...entry('', 1), ...projectIds.flatMap((id) => entry(`/project/${id}`, isArchived(id) ? 0.3 : 0.7))];
}
