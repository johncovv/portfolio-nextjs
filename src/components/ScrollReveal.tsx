'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const TARGETS = 'main section, main li, main figure, footer > .container';

/**
 * Fades content up as it scrolls into view. Only elements still below the fold
 * are hidden, and only once this runs, so nothing is hidden without JavaScript
 * or for content already on screen. Items in the same list come in one after
 * another.
 */
export function ScrollReveal() {
	const pathname = usePathname();

	useEffect(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const pending = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter(
			(el) => el.getBoundingClientRect().top > window.innerHeight * 0.9,
		);
		pending.forEach((el) => el.classList.add('reveal'));

		const observer = new IntersectionObserver(
			(entries) => {
				const shown = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
				shown.forEach((el, i) => {
					el.style.transitionDelay = `${Math.min(i, 6) * 60}ms`;
					el.classList.add('revealed');
					observer.unobserve(el);
				});
			},
			{ rootMargin: '0px 0px -8% 0px' },
		);
		pending.forEach((el) => observer.observe(el));

		return () => {
			observer.disconnect();
			pending.forEach((el) => el.classList.remove('reveal', 'revealed'));
		};
	}, [pathname]);

	return null;
}
