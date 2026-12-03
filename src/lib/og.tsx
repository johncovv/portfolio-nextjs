import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

import { site } from '@/data/site';

export const ogSize = { width: 1200, height: 630 };

const LOGO_PATHS = [
	'M686,722.5Q631,695,600.49,645T570,530V220q0-66,30.5-116T686,27Q741,0,814,0T942,27q55,27,85.5,77T1058,220H908q0-43-24.5-66.5T814,130q-45,0-69.5,23.5T720,220V530q0,43,24.5,66.5T814,620q45,0,69.5-23.5T908,530h150q0,66-30.5,116T942,723q-55,27-128,27T686,722.5Z',
	'M67.5,683.5Q0,621.5,0,514.5H150q0,47,27,74t73,27q46,0,73-26.5t27-72.5v-372H185V4.5H500v512q0,106-67.5,167.5T250,745.5Q135,745.5,67.5,683.5Z',
];

const MIME: Record<string, string> = { svg: 'image/svg+xml', png: 'image/png' };

/** Reads a file from /public as a data URI, since the OG renderer can't fetch relative paths. */
export async function publicDataUri(path: string) {
	const data = await readFile(join(process.cwd(), 'public', path));
	return `data:${MIME[path.split('.').pop()!]};base64,${data.toString('base64')}`;
}

export function renderOg({
	title,
	subtitle,
	logo,
	footer,
}: {
	title: string;
	subtitle: string;
	logo?: string;
	footer: string;
}) {
	return new ImageResponse(
		<div
			style={{
				width: '100%',
				height: '100%',
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'space-between',
				padding: 80,
				background: '#0A0A0A',
				color: '#EDEDED',
			}}
		>
			<svg viewBox="0 0 1058 750" width={68} height={48} fill="#EDEDED">
				{LOGO_PATHS.map((d) => (
					<path key={d} d={d} />
				))}
			</svg>
			<div style={{ display: 'flex', flexDirection: 'column' }}>
				<div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
					{logo && (
						<div
							style={{
								width: 96,
								height: 96,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								borderRadius: 16,
								background: '#161616',
								border: '1px solid #2E2E2E',
							}}
						>
							{/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
							<img src={logo} width={64} height={64} style={{ objectFit: 'contain' }} />
						</div>
					)}
					<div style={{ fontSize: 76, fontWeight: 600, letterSpacing: '-0.02em' }}>{title}</div>
				</div>
				<div style={{ marginTop: 20, fontSize: 34, color: '#A1A1A1', maxWidth: 1000 }}>{subtitle}</div>
			</div>
			<div
				style={{
					display: 'flex',
					justifyContent: 'space-between',
					paddingTop: 28,
					borderTop: '1px solid #1F1F1F',
					fontSize: 24,
					color: '#8A8A8A',
				}}
			>
				<span>{new URL(site.url).host}</span>
				<span>{footer}</span>
			</div>
		</div>,
		ogSize,
	);
}
