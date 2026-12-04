import { NextResponse, type NextRequest } from 'next/server';

import { site } from '@/data/site';
import { isLocale, LOCALE_COOKIE, pickLocale } from '@/i18n/config';

const CANONICAL_HOST = new URL(site.url).host;
/** Old domains that should land on the canonical one. */
const LEGACY_HOSTS = ['johncovv.com', 'www.johncovv.com', 'johncovv.dev', 'www.johncovv.dev', `www.${CANONICAL_HOST}`];

/** Sends paths without a locale to the visitor's language: saved choice, then browser, then English. */
export function proxy(request: NextRequest) {
	const host = request.headers.get('host')?.toLowerCase() ?? '';
	if (LEGACY_HOSTS.includes(host)) {
		const url = new URL(request.nextUrl.pathname + request.nextUrl.search, site.url);
		return NextResponse.redirect(url, 308);
	}

	const { pathname } = request.nextUrl;
	const first = pathname.split('/')[1];
	if (isLocale(first)) return;

	const saved = request.cookies.get(LOCALE_COOKIE)?.value;
	const locale = saved && isLocale(saved) ? saved : pickLocale(request.headers.get('accept-language'));

	const url = request.nextUrl.clone();
	url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
	const response = NextResponse.redirect(url);
	response.headers.set('Vary', 'Accept-Language, Cookie');
	return response;
}

export const config = {
	// Everything except Next internals, metadata routes and files with an extension.
	matcher: ['/((?!_next|api|sitemap.xml|robots.txt|llms.txt|manifest.webmanifest|.*\\.[\\w]+$).*)'],
};
