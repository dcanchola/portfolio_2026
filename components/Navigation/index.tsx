'use client';
import { RefObject, useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const NAV_GAP = 40;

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
    const [heroHeight, setHeroHeight] = useState(0);
    const [activeIndex, setActiveIndex] = useState(0);
    const [scrolled, setScrolled] = useState(false);
    const pastHero = inverted.length > 0 && inverted.every(Boolean);

    useEffect(() => {
        const section = lightSectionRef?.current;
        if (!section) return;

        const observer = new ResizeObserver(() => setHeroHeight(section.offsetHeight));
        observer.observe(section);
        return () => observer.disconnect();
    }, [lightSectionRef]);

    useEffect(() => {
        const sections = items.map((item) => item.url.startsWith('#') ? document.getElementById(item.url.slice(1)) : null);

        const update = () => {
            const section = lightSectionRef?.current;
            if (section) {
                const sectionBottom = section.getBoundingClientRect().bottom;
                // Link changes color once section edge passes its vertical center
                const next = itemRefs.current.map((item) => {
                    if (!item) return false;
                    const { top, bottom } = item.getBoundingClientRect();
                    return sectionBottom < (top + bottom) / 2;
                });

                // Skip re-rendering on scroll events that don't change any link
                setInverted((prev) => next.every((value, i) => value === prev[i]) && next.length === prev.length ? prev : next);
            }

            const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;
            let nextActive = 0;
            sections.forEach((el, i) => {
                if (el && (atBottom || el.getBoundingClientRect().top <= window.innerHeight / 2)) nextActive = i;
            });
            setActiveIndex(nextActive);
            setScrolled(window.scrollY > 0);
        };

        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);

        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, [items, lightSectionRef, heroHeight]);

    return (
        <ul
            style={{ '--nav-top': `calc(min(${heroHeight}px, 100svh) - ${NAV_GAP}px)` } as React.CSSProperties}
            className={`flex lg:flex-wrap justify-center md:justify-evenly w-max max-w-[calc(100%-32px)] lg:w-[120px] lg:max-w-none fixed md:gap-0 top-[12px] left-1/2 -translate-x-1/2 z-10 lg:top-(--nav-top) lg:bottom-auto lg:left-auto lg:translate-x-0 lg:-translate-y-full lg:right-[1%] items-center lg:p-0 transition duration-300 ${scrolled ? `${pastHero ? 'bg-[#94939c]/60' : 'bg-[#e4e9ec]/60'} backdrop-blur-md` : 'bg-transparent backdrop-blur-[0px]'} lg:bg-transparent lg:backdrop-blur-none rounded-full px-[10px] py-[6px]`}
        >
            {items.map((item, i) => {
                const isActive = i === activeIndex;
                return <li key={item.text} ref={(el) => { itemRefs.current[i] = el; }} className={`flex justify-center lg:justify-end lg:text-right lg:w-full lg:pr-4 lg:border-r-2 transition-colors duration-300 ${inverted[i] ? 'lg:border-white border-[#7B7B7B]' : 'border-[#7B7B7B]'}`}>
                    <Link href={item.url} onClick={() => setActiveIndex(i)} aria-current={isActive ? 'true' : undefined } className={`transition-colors duration-300 text-[10px] md:text-sm lg:text-base ${pastHero ? 'text-white' : 'text-[#6B6B6B]'} px-[36px] md:px-[12px] lg:px-[36px] py-[8px] rounded-full ${inverted[i] ? 'lg:text-white' : 'lg:text-[#6B6B6B]'} ${isActive && scrolled ? `${pastHero ? 'bg-[#7b9eb0]' : 'bg-[#b7d1de]'} lg:bg-transparent` : ''}`}>{item.text}</Link>
                </li>
            })}
        </ul>
    );
}

//#e4e9ec99
//#c0d4de
