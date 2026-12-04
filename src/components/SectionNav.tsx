'use client';

import Link from 'next/link';

import type { Locale } from '@/i18n/config';
import { useActiveSection } from './useActiveSection';

type Section = { id: string; label: string };

/** Header links to the home sections, marking the one in view. */
export function SectionNav({
	lang,
	sections,
	label,
	className,
}: {
	lang: Locale;
	sections: Section[];
	label: string;
	className?: string;
}) {
	const active = useActiveSection(sections.map((s) => s.id));
	return (
		<nav aria-label={label} className={className}>
			{sections.map((s) => (
				<Link key={s.id} href={`/${lang}#${s.id}`} aria-current={active === s.id ? 'location' : undefined}>
					{s.label}
				</Link>
			))}
		</nav>
	);
}
