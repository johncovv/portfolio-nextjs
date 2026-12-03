'use client';

import { useState } from 'react';

import { CopyIcon } from './icons';

export function CopyEmailButton({ email, className }: { email: string; className?: string }) {
	const [copied, setCopied] = useState(false);

	async function copy() {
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
			<span aria-live="polite">{copied ? 'Copiado!' : 'Copiar e-mail'}</span>
		</button>
	);
}
