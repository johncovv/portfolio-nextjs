'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';

import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from './icons';
import styles from './Lightbox.module.css';

type Shot = { src: StaticImageData; title: string };
type Labels = { close: string; previous: string; next: string };

/**
 * Full-screen viewer for the screenshots on a project page. The thumbnails stay
 * plain server-rendered links (marked with data-gallery-index) so they still work
 * without JavaScript; this component takes over their clicks.
 */
export function Lightbox({ images, name, labels }: { images: Shot[]; name: string; labels: Labels }) {
	const dialog = useRef<HTMLDialogElement>(null);
	const touchX = useRef<number | null>(null);
	const scroller = useRef<HTMLDivElement>(null);
	const [index, setIndex] = useState(0);

	const show = useCallback((i: number) => {
		setIndex(i);
		scroller.current?.scrollTo({ top: 0 });
	}, []);
	const go = useCallback(
		(step: number) => show((index + step + images.length) % images.length),
		[index, images.length, show],
	);

	useEffect(() => {
		const onClick = (e: MouseEvent) => {
			if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
			const link = (e.target as Element).closest<HTMLAnchorElement>('a[data-gallery-index]');
			if (!link) return;
			e.preventDefault();
			show(Number(link.dataset.galleryIndex));
			dialog.current?.showModal();
		};
		document.addEventListener('click', onClick);
		return () => document.removeEventListener('click', onClick);
	}, [show]);

	const onKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === 'ArrowRight') go(1);
		if (e.key === 'ArrowLeft') go(-1);
	};

	const shot = images[index];
	const many = images.length > 1;

	return (
		<dialog
			ref={dialog}
			className={styles.dialog}
			aria-label={name}
			onKeyDown={onKeyDown}
			onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
			onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
			onTouchEnd={(e) => {
				if (touchX.current === null) return;
				const dx = e.changedTouches[0].clientX - touchX.current;
				if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
				touchX.current = null;
			}}
		>
			<div className={styles.top}>
				<span className={styles.counter}>{many && `${index + 1} / ${images.length}`}</span>
				<button
					type="button"
					className={styles.button}
					onClick={() => dialog.current?.close()}
					aria-label={labels.close}
				>
					<CloseIcon size={20} />
				</button>
			</div>

			<div
				ref={scroller}
				className={styles.scroller}
				onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
			>
				{shot && (
					<Image
						key={shot.src.src}
						src={shot.src}
						alt={`${name}: ${shot.title}`}
						sizes="(max-width: 1100px) 100vw, 1100px"
						className={styles.image}
					/>
				)}
			</div>
			<p className={styles.caption}>{shot?.title}</p>

			{many && (
				<>
					<button
						type="button"
						className={`${styles.button} ${styles.prev}`}
						onClick={() => go(-1)}
						aria-label={labels.previous}
					>
						<ArrowLeftIcon size={20} />
					</button>
					<button
						type="button"
						className={`${styles.button} ${styles.next}`}
						onClick={() => go(1)}
						aria-label={labels.next}
					>
						<ArrowRightIcon size={20} />
					</button>
				</>
			)}
		</dialog>
	);
}
