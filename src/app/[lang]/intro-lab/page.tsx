import type { Metadata } from 'next';

import { IntroLab } from '@/components/IntroLab';

export const metadata: Metadata = { title: 'Intro lab', robots: { index: false, follow: false } };

export default function IntroLabPage() {
	return <IntroLab />;
}
