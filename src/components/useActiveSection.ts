'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * The id of the home section currently in view, so navigation links can mark
 * where the visitor is. Returns null outside the home page.
 */
export function useActiveSection(ids: string[]) {
	const pathname = usePathname();
	const onHome = /^\/(en|pt)\/?$/.test(pathname);
	const [active, setActive] = useState<string | null>(null);
	const key = ids.join(',');

	useEffect(() => {
		if (!onHome) return;
		const sections = key
			.split(',')
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => !!el);
		const observer = new IntersectionObserver(
			(entries) => {
				for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
			},
			// A section counts as current while it crosses the upper middle of the screen.
			{ rootMargin: '-35% 0px -60% 0px' },
		);
		sections.forEach((s) => observer.observe(s));
		return () => observer.disconnect();
	}, [onHome, key]);

	return onHome ? active : null;
}
