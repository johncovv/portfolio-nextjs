'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';

import { ArrowLeftIcon, ArrowRightIcon, ChevronDownIcon, CloseIcon } from './icons';
import { ProgressiveImage } from './ProgressiveImage';
import styles from './Lightbox.module.css';

type Shot = { src: StaticImageData; title: string };
type Labels = { close: string; previous: string; next: string; scroll: string };

const SIZES = '(max-width: 1100px) 100vw, 1100px';
const EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** How the next image should come in: grow from a thumbnail, or slide from a side. */
type Entrance = { from: DOMRect } | { dir: 1 | -1 } | null;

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
	const [more, setMore] = useState(false);
	const frame = useRef<HTMLDivElement>(null);
	const entrance = useRef<Entrance>(null);
	const closing = useRef(false);
	// Bumped on every open, so the entrance plays even when reopening the same image.
	const [opened, setOpened] = useState(0);

	// Whether the current image continues below the visible area.
	const measure = useCallback(() => {
		const el = scroller.current;
		if (el) setMore(el.scrollHeight - el.scrollTop - el.clientHeight > 8);
	}, []);

	useEffect(() => {
		const el = scroller.current;
		if (!el) return;
		const observer = new ResizeObserver(measure);
		observer.observe(el);
		for (const child of Array.from(el.children)) observer.observe(child);
		return () => observer.disconnect();
	}, [index, measure]);

	const show = useCallback((i: number) => {
		setIndex(i);
		scroller.current?.scrollTo({ top: 0 });
	}, []);
	const go = useCallback(
		(step: 1 | -1) => {
			entrance.current = { dir: step };
			show((index + step + images.length) % images.length);
		},
		[index, images.length, show],
	);

	// Play the entrance once the new image's frame is laid out.
	useLayoutEffect(() => {
		const el = frame.current;
		const how = entrance.current;
		entrance.current = null;
		if (!el || !how || reducedMotion()) return;

		if ('from' in how) {
			// Grow from the clicked thumbnail to the image's place.
			const to = el.getBoundingClientRect();
			const scale = how.from.width / to.width;
			el.animate(
				[
					{
						transformOrigin: 'top left',
						transform: `translate(${how.from.left - to.left}px, ${how.from.top - to.top}px) scale(${scale})`,
						opacity: 0.4,
					},
					{ transformOrigin: 'top left', transform: 'none', opacity: 1 },
				],
				{ duration: 420, easing: EASE },
			);
			dialog.current?.animate([{ backgroundColor: 'transparent' }, {}], { duration: 300 });
			try {
				dialog.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, pseudoElement: '::backdrop' });
			} catch {}
		} else {
			// Slide in from the side we are moving towards.
			el.animate(
				[
					{ transform: `translateX(${how.dir * 64}px)`, opacity: 0 },
					{ transform: 'none', opacity: 1 },
				],
				{ duration: 300, easing: EASE },
			);
		}
	}, [index, opened]);

	/** Fades the viewer out, then closes it. */
	const close = useCallback(() => {
		const d = dialog.current;
		if (!d?.open || closing.current) return;
		if (reducedMotion()) return d.close();
		closing.current = true;
		const fade = d.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(0.98)' }], {
			duration: 180,
			easing: 'ease-in',
		});
		try {
			d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, pseudoElement: '::backdrop', fill: 'forwards' });
		} catch {}
		fade.onfinish = () => {
			closing.current = false;
			d.close();
		};
	}, []);

	useEffect(() => {
		const onClick = (e: MouseEvent) => {
			if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
			const link = (e.target as Element).closest<HTMLAnchorElement>('a[data-gallery-index]');
			if (!link) return;
			e.preventDefault();
			const thumb = link.querySelector('img') ?? link;
			entrance.current = { from: thumb.getBoundingClientRect() };
			dialog.current?.showModal();
			setOpened((n) => n + 1);
			show(Number(link.dataset.galleryIndex));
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
			onCancel={(e) => {
				e.preventDefault();
				close();
			}}
			onClick={(e) => e.target === e.currentTarget && close()}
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
				<button type="button" className={styles.button} onClick={close} aria-label={labels.close}>
					<CloseIcon size={20} />
				</button>
			</div>

			<div className={styles.viewport}>
				<div
					ref={scroller}
					className={styles.scroller}
					onScroll={measure}
					onClick={(e) => e.target === e.currentTarget && close()}
				>
					{shot && (
						<div
							key={shot.src.src}
							ref={frame}
							className={styles.frame}
							style={{ aspectRatio: `${shot.src.width} / ${shot.src.height}` }}
						>
							<ProgressiveImage src={shot.src} alt={`${name}: ${shot.title}`} sizes={SIZES} />
						</div>
					)}
					{/* Warm up the neighbours so previous/next show instantly. */}
					{many &&
						[images[(index + 1) % images.length], images[(index - 1 + images.length) % images.length]].map((n) => (
							<Image key={n.src.src} src={n.src} alt="" sizes={SIZES} loading="eager" className={styles.hidden} />
						))}
				</div>
				{more && (
					<button
						type="button"
						className={styles.more}
						aria-label={labels.scroll}
						onClick={() => scroller.current?.scrollBy({ top: scroller.current.clientHeight * 0.8, behavior: 'smooth' })}
					>
						<ChevronDownIcon size={22} />
					</button>
				)}
			</div>
			<p className={styles.caption} aria-live="polite">
				{images.length > 1 && <span className="sr-only">{`${index + 1} / ${images.length}: `}</span>}
				{shot?.title}
			</p>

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
