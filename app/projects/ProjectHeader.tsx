'use client';
import { useSelectedLayoutSegment } from 'next/navigation';
import styles from './layout.module.scss';

const titles: Record<string, string> = {
    'sprout-homepage': 'SPROUT SOCIAL HOMEPAGE',
    'nextjs-template-engine': 'NEXTJS TEMPLATE ENGINE',
    '2026-year-in-review': '2026 YEAR IN REVIEW',
};

export default function ProjectHeader() {
    const segment = useSelectedLayoutSegment();
    return (
        <div className='flex items-center gap-3 md:gap-5 px-6 md:px-0 pt-[60px] opacity-100 starting:opacity-0 transition-opacity duration-[0.8s] ease-out'>
            <span className={`flex-1 h-px bg-[#8a8a8a] ${styles.lineLeft}`} aria-hidden />
            <img src='/aqua_diamond.svg' alt='' aria-hidden className={`w-4 h-4 md:w-6 md:h-6 ${styles.diamondLeft}`} />
            <h1 className='ff-prata text-[#434343] text-2xl md:text-4xl lg:text-[40px] text-center'>{segment ? titles[segment] : ''}</h1>
            <img src='/aqua_diamond.svg' alt='' aria-hidden className={`w-4 h-4 md:w-6 md:h-6 ${styles.diamondRight}`} />
            <span className={`flex-1 h-px bg-[#8a8a8a] ${styles.lineRight}`} aria-hidden />
        </div>
    );
}
