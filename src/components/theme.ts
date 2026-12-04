export type Theme = 'dark' | 'light';

export const THEME_KEY = 'johncovv@theme';

export const INTRO_KEY = 'johncovv@intro';

/**
 * Runs before paint: applies the saved theme so it never flashes, and turns the
 * intro animation off after the first page of a session.
 */
export const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='dark'&&t!=='light'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}d.dataset.theme=t}catch(e){d.dataset.theme='dark'}try{if(sessionStorage.getItem('${INTRO_KEY}')){d.dataset.intro='off'}else{sessionStorage.setItem('${INTRO_KEY}','1')}}catch(e){d.dataset.intro='off'}})()`;

export function toggleTheme(): Theme {
	const root = document.documentElement;
	const next: Theme = root.dataset.theme === 'light' ? 'dark' : 'light';
	root.dataset.theme = next;
	try {
		localStorage.setItem(THEME_KEY, next);
	} catch {}
	return next;
}
