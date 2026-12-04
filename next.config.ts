import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	poweredByHeader: false,
	images: {
		formats: ['image/avif', 'image/webp'],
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
