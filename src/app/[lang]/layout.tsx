import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { notFound } from 'next/navigation';

import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { MobileNav } from '@/components/MobileNav';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Splash } from '@/components/Splash';
import { themeScript } from '@/components/theme';
import { site } from '@/data/site';
import { htmlLang, isLocale, locales, ogLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/ui';
import { alternates } from '@/lib/seo';
import '../globals.css';

const sans = Geist({ subsets: ['latin'], variable: '--font-sans' });
const mono = Geist_Mono({ subsets: ['latin'], weight: '400', variable: '--font-mono' });

export const dynamicParams = false;

export function generateStaticParams() {
	return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
	const { lang } = await params;
	if (!isLocale(lang)) return {};
	const title = `${site.name} · ${site.role}`;
	return {
		metadataBase: new URL(site.url),
		title: { default: title, template: `%s · ${site.name}` },
		description: site.description[lang],
		applicationName: site.name,
		authors: [{ name: site.name, url: site.url }],
		creator: site.name,
		keywords: [site.name, site.alias, 'Tech Lead', 'Full Stack', 'TypeScript', 'Python', 'C#', '.NET', 'Next.js'],
		alternates: alternates(lang, ''),
		openGraph: {
			type: 'website',
			locale: ogLocale[lang],
			alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
			url: `/${lang}`,
			siteName: site.name,
			title,
			description: site.description[lang],
		},
		twitter: { card: 'summary_large_image', creator: '@johncovv', site: '@johncovv' },
		robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 } },
		icons: {
			icon: [
				{ url: '/favicon.ico', sizes: '48x48' },
				{ url: '/icon.svg', type: 'image/svg+xml' },
			],
			apple: '/icons/apple-touch-icon.png',
		},
		manifest: '/manifest.webmanifest',
		formatDetection: { email: false, telephone: false, address: false },
	};
}

export const viewport: Viewport = {
	themeColor: [
		{ media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
		{ media: '(prefers-color-scheme: light)', color: '#fafafa' },
	],
};

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
	const { lang } = await params;
	if (!isLocale(lang)) notFound();
	const t = getDictionary(lang);

	return (
		<html
			lang={htmlLang[lang]}
			data-scroll-behavior="smooth"
			className={`${sans.variable} ${mono.variable}`}
			suppressHydrationWarning
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
			</head>
			<body>
				<Splash />
				<span id="top" />
				<a href="#content" className="skip-link">
					{t.a11y.skip}
				</a>
				<Header lang={lang} t={t} />
				<main id="content" tabIndex={-1}>
					{children}
				</main>
				<Footer lang={lang} t={t} />
				<span id="new-tab" hidden>
					{t.a11y.newTab}
				</span>
				<ScrollReveal />
				<MobileNav lang={lang} t={{ nav: t.nav, theme: t.theme }} />
			</body>
		</html>
	);
}
