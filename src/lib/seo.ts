import type { Metadata } from 'next';

import { site } from '@/data/site';
import { locales, type Locale } from '@/i18n/config';

/** Canonical URL plus hreflang links for a path that exists in every locale. */
export function alternates(lang: Locale, path: string): Metadata['alternates'] {
	return {
		canonical: `/${lang}${path}`,
		languages: {
			...Object.fromEntries(locales.map((l) => [l === 'pt' ? 'pt-BR' : l, `/${l}${path}`])),
			'x-default': `/en${path}`,
		},
	};
}

export const absolute = (path: string) => `${site.url}${path}`;

/** Serializes JSON-LD safely for a <script> tag. */
export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });
