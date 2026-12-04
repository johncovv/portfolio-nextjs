'use client';

import { useState } from 'react';

import { decodeEmail } from './email';
import { CopyIcon } from './icons';

export function CopyEmailButton({
	labels,
	className,
}: {
	labels: { copy: string; copied: string };
	className?: string;
}) {
	const [copied, setCopied] = useState(false);

	async function copy() {
		const email = decodeEmail();
		try {
			await navigator.clipboard.writeText(email);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			window.location.href = `mailto:${email}`;
		}
	}

	return (
		<button type="button" className={className} onClick={copy}>
			<CopyIcon size={16} />
			<span aria-live="polite">{copied ? labels.copied : labels.copy}</span>
		</button>
	);
}
