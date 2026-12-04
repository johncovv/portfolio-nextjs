import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

import {
	logoAccent,
	markPaths,
	markViewBox,
	wordmarkPaths,
	wordmarkViewBox,
	type LogoPath,
} from '@/components/logo-paths';
import { site } from '@/data/site';

export const ogSize = { width: 1200, height: 630 };

/** A logo at the given height, in the share-banner colours. */
function brand(viewBox: string, paths: LogoPath[], height: number) {
	const [, , w, h] = viewBox.split(' ').map(Number);
	return (
		<svg viewBox={viewBox} width={Math.round((height * w) / h)} height={height}>
			{paths.map((p) => (
				<path key={p.d} d={p.d} fill={p.accent ? logoAccent : '#EDEDED'} />
			))}
		</svg>
	);
}

const MIME: Record<string, string> = { svg: 'image/svg+xml', png: 'image/png' };

/** Reads a file from /public as a data URI, since the OG renderer can't fetch relative paths. */
export async function publicDataUri(path: string) {
	const data = await readFile(join(process.cwd(), 'public', path));
	return `data:${MIME[path.split('.').pop()!]};base64,${data.toString('base64')}`;
}

type OgInput = {
	/** Leave out to use the full wordmark as the title (home banner). */
	title?: string;
	subtitle: string;
	/** Small line above the title, e.g. "Project · In production". */
	eyebrow?: string;
	logo?: string;
	chips?: string[];
	footer: string;
};

export function renderOg({ title, subtitle, eyebrow, logo, chips, footer }: OgInput) {
	return new ImageResponse(
		<div
			style={{
				width: '100%',
				height: '100%',
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'space-between',
				padding: 72,
				background: '#0A0A0A',
				color: '#EDEDED',
			}}
		>
			<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
				{title ? brand(wordmarkViewBox, wordmarkPaths, 30) : brand(markViewBox, markPaths, 40)}
				{eyebrow && <div style={{ fontSize: 24, color: '#8A8A8A' }}>{eyebrow}</div>}
			</div>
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
					{title ? (
						<div style={{ fontSize: title.length > 18 ? 64 : 76, fontWeight: 600, letterSpacing: '-0.02em' }}>
							{title}
						</div>
					) : (
						brand(wordmarkViewBox, wordmarkPaths, 84)
					)}
				</div>
				<div style={{ marginTop: 20, fontSize: 32, lineHeight: 1.35, color: '#A1A1A1', maxWidth: 1020 }}>
					{subtitle}
				</div>
				{chips && chips.length > 0 && (
					<div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
						{chips.slice(0, 5).map((c) => (
							<div
								key={c}
								style={{
									padding: '8px 16px',
									borderRadius: 10,
									background: '#1C1C1C',
									color: '#C7C7C7',
									fontSize: 22,
								}}
							>
								{c}
							</div>
						))}
					</div>
				)}
			</div>
			<div
				style={{
					display: 'flex',
					justifyContent: 'space-between',
					paddingTop: 24,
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
