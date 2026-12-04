import { getSiteContent, site } from '@/data/site';
import type { Locale } from '@/i18n/config';
import { ogSize, renderOg } from '@/lib/og';

export function generateImageMetadata() {
	return [{ id: 'card', alt: `${site.name} · ${site.role}`, size: ogSize, contentType: 'image/png' }];
}

export default async function Image({ params }: { params: Promise<{ lang: Locale }> }) {
	const { lang } = await params;
	return renderOg({
		title: site.name,
		subtitle: site.role,
		eyebrow: getSiteContent(lang).location,
		chips: ['TypeScript', 'Python', 'C#/.NET', 'React', 'Next.js'],
		footer: 'Portfolio',
	});
}
