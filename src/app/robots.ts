import type { MetadataRoute } from 'next';

import { site } from '@/data/site';

// Crawlers known for scraping contact data or aggressive, low-value crawling.
const blocked = ['MJ12bot', 'DotBot', 'BLEXBot', 'MegaIndex', 'SemrushBot', 'AhrefsBot', 'PetalBot', 'Bytespider'];

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			{ userAgent: '*', allow: '/', disallow: ['/api/'] },
			{ userAgent: blocked, disallow: '/' },
		],
		sitemap: `${site.url}/sitemap.xml`,
		host: site.url,
	};
}
