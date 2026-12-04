import Image from 'next/image';

import type { Project } from '@/data/projects';
import styles from './ProjectLogo.module.css';

/** Shows the logo in a tile, or the name's initial when there is no logo. */
export function ProjectLogo({
	logo,
	name,
	size = 40,
	decorative,
}: {
	logo: Project['logo'];
	name: string;
	size?: number;
	/** The project's name is right next to it, so screen readers skip the logo. */
	decorative?: boolean;
}) {
	const inner = Math.round(size * 0.65);
	return (
		<span className={`${styles.tile} ${logo.darkTile ? styles.dark : ''}`} style={{ width: size, height: size }}>
			{logo.src ? (
				<Image src={logo.src} alt={decorative ? '' : logo.alt} width={inner} height={inner} className={styles.img} />
			) : (
				<span className={styles.initial} style={{ fontSize: Math.round(size * 0.42) }} aria-hidden="true">
					{name.charAt(0)}
				</span>
			)}
		</span>
	);
}
