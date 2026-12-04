import { NextResponse, type NextRequest } from 'next/server';

import { isLocale, LOCALE_COOKIE, pickLocale } from '@/i18n/config';

/** Sends paths without a locale to the visitor's language: saved choice, then browser, then English. */
export function proxy(request: NextRequest) {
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
