import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { MobileNav } from '@/components/MobileNav';
import { themeScript } from '@/components/theme';
import { site } from '@/data/site';
import './globals.css';

const sans = Geist({ subsets: ['latin'], variable: '--font-sans' });
const mono = Geist_Mono({ subsets: ['latin'], weight: '400', variable: '--font-mono' });

export const metadata: Metadata = {
	metadataBase: new URL(site.url),
	title: {
		default: `${site.name} · ${site.role}`,
		template: `%s · ${site.name}`,
	},
	description: site.description,
	applicationName: site.name,
	authors: [{ name: site.name, url: site.url }],
	creator: site.name,
	alternates: { canonical: '/' },
	openGraph: {
		type: 'website',
		locale: 'pt_BR',
		url: '/',
		siteName: site.name,
		title: `${site.name} · ${site.role}`,
		description: site.description,
	},
	twitter: {
		card: 'summary_large_image',
		creator: '@johncovv',
	},
	robots: { index: true, follow: true },
};

export const viewport: Viewport = {
	themeColor: [
		{ media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
		{ media: '(prefers-color-scheme: light)', color: '#fafafa' },
	],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="pt-BR" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
			</head>
			<body>
				<span id="topo" />
				<Header />
				<main>{children}</main>
				<Footer />
				<MobileNav />
			</body>
		</html>
	);
}
