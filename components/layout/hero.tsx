'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const floatingElements = [
	{ type: 'star', className: 'top-8 left-10', size: 16, delay: 0 },
	{ type: 'star', className: 'top-16 left-1/2', size: 14, delay: 0.4 },
	{ type: 'star', className: 'top-12 right-12', size: 15, delay: 0.2 },
	{ type: 'star', className: 'bottom-20 left-20', size: 14, delay: 0.6 },
	{ type: 'star', className: 'top-28 left-1/4', size: 13, delay: 0.7 },
	{ type: 'star', className: 'top-24 right-24', size: 13, delay: 0.3 },
	{ type: 'star', className: 'bottom-32 right-1/3', size: 14, delay: 0.8 },
	{ type: 'star', className: 'bottom-12 left-1/3', size: 13, delay: 0.5 },
	{ type: 'star', className: 'top-6 right-1/4', size: 12, delay: 0.15 },
	{ type: 'star', className: 'top-32 right-10', size: 11, delay: 0.55 },
	{ type: 'star', className: 'top-40 left-8', size: 12, delay: 0.25 },
	{ type: 'star', className: 'bottom-40 left-1/2', size: 12, delay: 0.65 },
	{ type: 'star', className: 'bottom-16 right-20', size: 11, delay: 0.35 },
	{ type: 'star', className: 'bottom-8 right-1/3', size: 12, delay: 0.45 },
	{ type: 'moon', className: 'top-10 right-36', size: 40, delay: 0.1 },
	{ type: 'moon', className: 'bottom-24 right-14', size: 34, delay: 0.5 },
	{ type: 'moon', className: 'top-20 left-2/3', size: 32, delay: 0.2 },
	{ type: 'moon', className: 'bottom-28 left-12', size: 30, delay: 0.9 },
	{ type: 'moon', className: 'top-36 left-16', size: 28, delay: 0.6 },
	{ type: 'moon', className: 'bottom-36 right-1/4', size: 30, delay: 0.75 },
	{ type: 'moon', className: 'bottom-25 left-1/4', size: 30, delay: 0.75 },
	{ type: 'moon', className: 'bottom-45 left-1/2', size: 30, delay: 0.75 },
];

const cloudElements = [
	{ left: '-4%', size: 140, bottom: -32, opacity: 0.95 },
	{ left: '0%', size: 160, bottom: -42, opacity: 0.95 },
	{ left: '5%', size: 200, bottom: -52, opacity: 0.9 },
	{ left: '10%', size: 150, bottom: -42, opacity: 0.92 },
	{ left: '15%', size: 210, bottom: -52, opacity: 0.9 },
	{ left: '20%', size: 230, bottom: -52, opacity: 0.9 },
	{ left: '25%', size: 170, bottom: -42, opacity: 0.95 },
	{ left: '30%', size: 190, bottom: -42, opacity: 0.9 },
	{ left: '35%', size: 150, bottom: -42, opacity: 0.92 },
	{ left: '40%', size: 160, bottom: -42, opacity: 0.9 },
	{ left: '45%', size: 140, bottom: -42, opacity: 0.85 },
	{ left: '50%', size: 190, bottom: -42, opacity: 0.86 },
	{ left: '55%', size: 150, bottom: -42, opacity: 0.88 },
	{ left: '60%', size: 220, bottom: -52, opacity: 0.84 },
	{ left: '65%', size: 155, bottom: -52, opacity: 0.86 },
	{ left: '70%', size: 210, bottom: -52, opacity: 0.85 },
	{ left: '75%', size: 190, bottom: -52, opacity: 0.87 },
	{ left: '80%', size: 140, bottom: -42, opacity: 0.86 },
	{ left: '85%', size: 200, bottom: -52, opacity: 0.86 },
	{ left: '90%', size: 180, bottom: -42, opacity: 0.86 },
	{ left: '95%', size: 140, bottom: -42, opacity: 0.86 },
];

const carouselImages = [
	{
		src: 'https://images.pexels.com/photos/32432130/pexels-photo-32432130.jpeg',
		alt: 'Colorful toy playhouse',
	},
	{
		src: 'https://images.pexels.com/photos/3933021/pexels-photo-3933021.jpeg',
		alt: 'Cozy play tent setup',
	},
	{
		src: 'https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg',
		alt: 'Wooden building blocks',
	},
];

export function Hero() {
	const [activeIndex, setActiveIndex] = useState(0);

	useEffect(() => {
		const timer = window.setInterval(() => {
			setActiveIndex(current => (current + 1) % carouselImages.length);
		}, 3500);
		return () => window.clearInterval(timer);
	}, []);

	return (
		<section className='relative h-[calc(100vh-64px)] w-full overflow-hidden bg-primary px-6 pb-0 pt-10 text-primary-foreground shadow-sm md:px-12 md:pt-16'>
			<div className='pointer-events-none absolute inset-0'>
				<div className='absolute inset-0' />
				{floatingElements.map(item => (
					<motion.span
						key={`${item.type}-${item.className}`}
						className={`absolute ${item.className}`}
						animate={{ y: [0, -10, 0] }}
						transition={{
							duration: 4,
							repeat: Infinity,
							ease: 'easeInOut',
							delay: item.delay,
						}}
					>
						{item.type === 'star' ? (
							<img
								src='/star.svg'
								alt=''
								aria-hidden='true'
								className='block opacity-80'
								style={{ height: item.size, width: item.size }}
							/>
						) : (
							<img
								src='/moon.svg'
								alt=''
								aria-hidden='true'
								className='block opacity-70'
								style={{ height: item.size, width: item.size }}
							/>
						)}
					</motion.span>
				))}
			</div>

			<div className='relative grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center'>
				<div className='space-y-6'>
					<motion.h1
						className='text-3xl font-semibold tracking-tight md:text-5xl'
						initial={{ opacity: 0, y: 12 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
					>
						Magical playhouses and toys that spark big smiles.
					</motion.h1>
					<motion.p
						className='text-base text-primary-foreground/80 md:text-lg'
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.05 }}
					>
						Discover cozy tents, creative kits, and joyful play essentials
						designed for curious little explorers.
					</motion.p>
					<motion.div
						className='flex flex-wrap gap-3'
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.1 }}
					>
						<Button
							asChild
							className='rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90'
						>
							<Link href='/shop'>Shop Now</Link>
						</Button>
					</motion.div>
				</div>

				<motion.div
					className='relative'
					initial={{ opacity: 0, scale: 0.98 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.6, delay: 0.1 }}
				>
					<div className='absolute -inset-4 rounded-3xl bg-primary-foreground/10 blur-2xl' />
					{/* <div className='relative overflow-hidden rounded-3xl border border-primary-foreground/20 bg-primary-foreground/10 p-4'> */}

					<div className='relative mt-4 aspect-4/3 overflow-hidden rounded-2xl bg-primary-foreground/10'>
						<AnimatePresence mode='sync'>
							<motion.img
								key={carouselImages[activeIndex].src}
								src={carouselImages[activeIndex].src}
								alt={carouselImages[activeIndex].alt}
								className='absolute inset-0 h-full w-full object-cover'
								initial={{ opacity: 0, scale: 1.02 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 0.98 }}
								transition={{ duration: 0.7, ease: 'easeInOut' }}
							/>
						</AnimatePresence>
					</div>
					{/* <div className='mt-4 flex items-center justify-center gap-2'>
							{carouselImages.map((_, index) => (
								<span
									key={`dot-${index}`}
									className={`h-2 w-2 rounded-full transition-colors ${
										index === activeIndex
											? 'bg-primary-foreground'
											: 'bg-primary-foreground/40'
									}`}
								/>
							))}
						</div> */}
					{/* </div> */}
				</motion.div>
			</div>

			<div className='pointer-events-none absolute inset-x-0 bottom-0 h-28 md:h-36'>
				{cloudElements.map((cloud, index) => (
					<img
						key={`cloud-${index}`}
						src='/cloud.svg'
						alt=''
						aria-hidden='true'
						className='absolute bottom-0'
						style={{
							left: cloud.left,
							height: cloud.size,
							width: cloud.size * 1.6,
							bottom: cloud.bottom,
							opacity: cloud.opacity,
						}}
					/>
				))}
			</div>
		</section>
	);
}
