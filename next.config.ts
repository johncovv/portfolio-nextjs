import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	poweredByHeader: false,
	images: {
		formats: ['image/avif', 'image/webp'],
		// 30 is used for the quick low-quality preview of screenshots.
		qualities: [30, 75],
		minimumCacheTTL: 60 * 60 * 24 * 365,
	},
	async headers() {
		return [
			{
				source: '/assets/:path*',
				headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, stale-while-revalidate=86400' }],
			},
		];
	},
};

export default nextConfig;
