import Image from 'next/image';

import type { Project } from '@/data/projects';
import styles from './ProjectLogo.module.css';

export function ProjectLogo({ logo, size = 40 }: { logo: Project['logo']; size?: number }) {
	const inner = Math.round(size * 0.65);
	return (
		<span className={`${styles.tile} ${logo.darkTile ? styles.dark : ''}`} style={{ width: size, height: size }}>
			<Image src={logo.src} alt={logo.alt} width={inner} height={inner} className={styles.img} />
		</span>
	);
}
