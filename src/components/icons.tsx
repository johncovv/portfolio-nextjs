import type { SVGProps } from 'react';

function Icon({ size = 18, children, ...rest }: SVGProps<SVGSVGElement> & { size?: number }) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={1.8}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			{...rest}
		>
			{children}
		</svg>
	);
}

type P = SVGProps<SVGSVGElement> & { size?: number };

export const SunIcon = (p: P) => (
	<Icon {...p}>
		<circle cx="12" cy="12" r="4" />
		<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
	</Icon>
);

export const MoonIcon = (p: P) => (
	<Icon {...p}>
		<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
	</Icon>
);

export const CopyIcon = (p: P) => (
	<Icon {...p}>
		<rect x="9" y="9" width="13" height="13" rx="2" />
		<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
	</Icon>
);

export const GitHubIcon = (p: P) => (
	<Icon {...p}>
		<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
		<path d="M9 18c-4.51 2-5-2-7-2" />
	</Icon>
);

export const LinkedInIcon = (p: P) => (
	<Icon {...p}>
		<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
		<rect x="2" y="9" width="4" height="12" />
		<circle cx="4" cy="4" r="2" />
	</Icon>
);

export const ArrowUpIcon = (p: P) => (
	<Icon {...p}>
		<path d="M12 19V5M5 12l7-7 7 7" />
	</Icon>
);

export const MenuIcon = (p: P) => (
	<Icon {...p}>
		<path d="M4 7h16M4 12h16M4 17h16" />
	</Icon>
);

export const CloseIcon = (p: P) => (
	<Icon {...p}>
		<path d="M6 6l12 12M18 6L6 18" />
	</Icon>
);

export const GlobeIcon = (p: P) => (
	<Icon {...p}>
		<circle cx="12" cy="12" r="9" />
		<path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
	</Icon>
);

export const ArrowLeftIcon = (p: P) => (
	<Icon {...p}>
		<path d="M19 12H5M12 19l-7-7 7-7" />
	</Icon>
);

export const ArrowRightIcon = (p: P) => (
	<Icon {...p}>
		<path d="M5 12h14M12 5l7 7-7 7" />
	</Icon>
);

export const ChevronDownIcon = (p: P) => (
	<Icon {...p}>
		<path d="M6 9l6 6 6-6" />
	</Icon>
);
