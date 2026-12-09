'use client';
import { RefObject, useEffect, useRef, useState } from 'react';
import Link from 'next/link';

interface NavigationItem {
    text: string,
    url: string,
}

type NavigationProps = {
    items: NavigationItem[];
    // Links turn white once they've scrolled past the bottom of this section
    lightSectionRef?: RefObject<HTMLElement | null>;
}

export default function Navigation({items, lightSectionRef}: NavigationProps) {
    const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
    const [inverted, setInverted] = useState<boolean[]>([]);

    useEffect(() => {
        if (!lightSectionRef) return;

        const update = () => {
            const section = lightSectionRef.current;
            if (!section) return;

            const sectionBottom = section.getBoundingClientRect().bottom;
            // Link changes color once section edge passes its vertical center
            const next = itemRefs.current.map((item) => {
                if (!item) return false;
                const { top, bottom } = item.getBoundingClientRect();
                return sectionBottom < (top + bottom) / 2;
            });

            // Skip re-rendering on scroll events that don't change any link
            setInverted((prev) => next.every((value, i) => value === prev[i]) && next.length === prev.length ? prev : next);
        };

        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);

        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, [lightSectionRef]);

    return (
        <ul className='flex flex-wrap w-[120px] lg:fixed bottom-[40px] right-[1%] border-r-2 border-[#7B7B7B] pr-4'>
            {items.map((item, i) => (
                <li key={item.text} ref={(el) => { itemRefs.current[i] = el; }} className='text-right w-full'>
                    <Link href={item.url} className={`transition-colors duration-300 ${inverted[i] ? 'lg:text-white text-[#6B6B6B]' : 'text-[#6B6B6B]'}`}>{item.text}</Link>
                </li>
            ))}
        </ul>
    );
}
