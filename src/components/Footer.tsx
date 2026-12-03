import { site } from '@/data/site';

export function Footer() {
	return (
		<footer style={{ borderTop: '1px solid var(--border)' }}>
			<div className="container" style={{ paddingTop: 28, paddingBottom: 40, fontSize: 13, color: 'var(--subtle)' }}>
				© {site.firstYear}–{new Date().getFullYear()} {site.name}
			</div>
		</footer>
	);
}
