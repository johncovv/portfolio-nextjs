'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';

import styles from './ProgressiveImage.module.css';

type Props = {
	src: StaticImageData;
	alt: string;
	/** Sizes for the final image. */
	sizes: string;
	preload?: boolean;
	className?: string;
};

/**
 * Loads a screenshot in three steps: the inline blur placeholder, a small low-quality
 * preview, then the full image fading in over it once it has loaded. Fills its
 * parent, which sets the frame (position and aspect ratio).
 */
export function ProgressiveImage({ src, alt, sizes, preload, className }: Props) {
	const [loaded, setLoaded] = useState(false);

	return (
		<>
			<Image
				src={src}
				alt=""
				aria-hidden="true"
				fill
				sizes="320px"
				quality={30}
				placeholder="blur"
				preload={preload}
				className={`${styles.layer} ${className ?? ''}`}
			/>
			<Image
				src={src}
				alt={alt}
				fill
				sizes={sizes}
				onLoad={() => setLoaded(true)}
				className={`${styles.layer} ${styles.full} ${loaded ? styles.loaded : ''} ${className ?? ''}`}
			/>
		</>
	);
}
