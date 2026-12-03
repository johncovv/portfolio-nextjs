export type Theme = 'dark' | 'light';

export const THEME_KEY = 'johncovv@theme';

/** Runs before paint so the saved theme never flashes. */
export const themeScript = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='dark'&&t!=='light'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})()`;

export function toggleTheme(): Theme {
	const root = document.documentElement;
	const next: Theme = root.dataset.theme === 'light' ? 'dark' : 'light';
	root.dataset.theme = next;
	try {
		localStorage.setItem(THEME_KEY, next);
	} catch {}
	return next;
}
