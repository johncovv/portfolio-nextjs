export type Theme = 'dark' | 'light';

export const THEME_KEY = 'johncovv@theme';

/**
 * Runs before paint: applies the saved theme so it never flashes, and turns the
 * intro animation off when the page was reached from another page of the site
 * (e.g. the language switch) or with back/forward. Opening or reloading the site
 * plays it.
 */
export const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='dark'&&t!=='light'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}d.dataset.theme=t}catch(e){d.dataset.theme='dark'}try{var n=performance.getEntriesByType('navigation')[0],k=n&&n.type,r=document.referrer;if(k==='back_forward'||(k!=='reload'&&r&&new URL(r).origin===location.origin)){d.dataset.intro='off'}}catch(e){}})()`;

export function toggleTheme(): Theme {
	const root = document.documentElement;
	const next: Theme = root.dataset.theme === 'light' ? 'dark' : 'light';
	root.dataset.theme = next;
	try {
		localStorage.setItem(THEME_KEY, next);
	} catch {}
	return next;
}
