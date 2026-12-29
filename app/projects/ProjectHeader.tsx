'use client';
import { useSelectedLayoutSegment } from 'next/navigation';
import styles from './layout.module.scss';
import { projects } from './projects';

export default function ProjectHeader() {
    const segment = useSelectedLayoutSegment();
    const title = projects.find((project) => project.href === segment)?.title ?? '';
    return (
        <div className='flex flex-wrap md:flex-nowrap items-center gap-x-3 gap-y-6 md:gap-4 lg:gap-5 pt-[60px] opacity-100 starting:opacity-0 transition-opacity duration-[0.8s] ease-out'>
            <span className={`flex-1 min-w-6 h-px bg-[#8a8a8a] ${styles.lineLeft}`} aria-hidden />
            <img src='/aqua_diamond.svg' alt='' aria-hidden className={`w-4 h-4 lg:w-5 lg:h-5 ${styles.diamondLeft}`} />
            <h1 className='ff-prata text-[#434343] text-3xl lg:text-[40px] text-center uppercase w-full md:w-auto order-first md:order-none'>{title}</h1>
            <img src='/aqua_diamond.svg' alt='' aria-hidden className={`hidden md:block w-4 h-4 lg:w-5 lg:h-5 ${styles.diamondRight}`} />
            <span className={`flex-1 min-w-6 h-px bg-[#8a8a8a] ${styles.lineRight}`} aria-hidden />
        </div>
    );
}
