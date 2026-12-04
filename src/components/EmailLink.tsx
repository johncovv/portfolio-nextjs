'use client';

import { decodeEmail } from './email';
import { useMounted } from './useMounted';

/** Renders the e-mail only in the browser, so it isn't in the server HTML. */
export function EmailLink({ className }: { className?: string }) {
	const mounted = useMounted();
	if (!mounted) return <span className={className}>contact [at] johncovv [dot] dev</span>;
	const email = decodeEmail();
	return (
		<a href={`mailto:${email}`} className={className}>
			{email}
		</a>
	);
}
