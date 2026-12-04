export const locales = ['en', 'pt'] as const;
export type Locale = (typeof locales)[number];

/** Used when the browser's language can't be matched. */
export const defaultLocale: Locale = 'en';

export const LOCALE_COOKIE = 'lang';

export const htmlLang: Record<Locale, string> = { en: 'en', pt: 'pt-BR' };
export const ogLocale: Record<Locale, string> = { en: 'en_US', pt: 'pt_BR' };

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** A value written in every locale. */
export type L<T = string> = Record<Locale, T>;

export function pickLocale(accept: string | null): Locale {
	for (const part of (accept ?? '').split(',')) {
		const tag = part.split(';')[0].trim().toLowerCase();
		if (tag === '*' || !tag) continue;
		const base = tag.split('-')[0];
		if (isLocale(base)) return base;
	}
	return defaultLocale;
}
