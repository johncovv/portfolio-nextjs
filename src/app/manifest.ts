import type { MetadataRoute } from 'next';

import { site } from '@/data/site';

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: `${site.name} · ${site.role}`,
		short_name: site.name,
		description: site.description.en,
		start_url: '/',
		display: 'standalone',
		background_color: '#0a0a0a',
		theme_color: '#0a0a0a',
		icons: [
			{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
			{ src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
			{ src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
		],
	};
}
