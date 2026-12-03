import { renderOg } from '@/lib/og';
import { site } from '@/data/site';

export const alt = `${site.name} · ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
	return renderOg({ title: site.name, subtitle: site.role, footer: 'TypeScript · Python · C#/.NET' });
}
