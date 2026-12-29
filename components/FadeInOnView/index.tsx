'use client';
import { useRef } from 'react';
import { useInView } from '@/app/hooks/useInView';

type FadeInOnViewProps = {
    className?: string,
    children: React.ReactNode,
}

export default function FadeInOnView({ className = '', children }: FadeInOnViewProps) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref);

    return (
        <div ref={ref} className={`${className} transition-[opacity,translate] duration-[1.5s] ease-out motion-reduce:transition-none ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[20px]'}`}>
            {children}
        </div>
    );
}
