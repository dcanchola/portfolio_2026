'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './Navigation.module.scss';
import Link from 'next/link';

const NAV_GAP = 40;
const NAV_RIGHT = '2vw';

interface NavigationItem {
    text: string,
    url: string,
}

type NavigationProps = {
    items: NavigationItem[];
    // Links turn white once they've scrolled past the bottom of this section
    lightSectionId?: string;
    frostSectionId?: string;
}

export default function Navigation({items, lightSectionId, frostSectionId}: NavigationProps) {
    const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
    const barRef = useRef<HTMLDivElement>(null);
    const [barHeight, setBarHeight] = useState(0);
    const [inverted, setInverted] = useState<boolean[]>([]);
    const [heroHeight, setHeroHeight] = useState(0);
    const [activeIndex, setActiveIndex] = useState(0);
    const [measured, setMeasured] = useState(false);
    const [animate, setAnimate] = useState(false);
    const [frosted, setFrosted] = useState(false);
    const [pointerTop, setPointerTop] = useState<number | null>(null);

    useEffect(() => {
        const section = lightSectionId ? document.getElementById(lightSectionId) : null;
        if (!section) return;

        const observer = new ResizeObserver(() => setHeroHeight(section.offsetHeight));
        observer.observe(section);
        return () => observer.disconnect();
    }, [lightSectionId]);

    useEffect(() => {
        const bar = barRef.current;
        if (!bar) return;

        const observer = new ResizeObserver(() => setBarHeight(bar.offsetHeight));
        observer.observe(bar);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const sections = items.map((item) => item.url.startsWith('#') ? document.getElementById(item.url.slice(1)) : null);
        const lightSection = lightSectionId ? document.getElementById(lightSectionId) : null;
        const frostSection = frostSectionId ? document.getElementById(frostSectionId) : null;

        const update = () => {
            if (lightSection) {
                const sectionBottom = lightSection.getBoundingClientRect().bottom;
                // Link changes color once section edge passes its vertical center
                const next = itemRefs.current.map((item) => {
                    if (!item) return false;
                    const { top, bottom } = item.getBoundingClientRect();
                    return sectionBottom < (top + bottom) / 2;
                });

                // Skip re-rendering on scroll events that don't change any link
                setInverted((prev) => next.every((value, i) => value === prev[i]) && next.length === prev.length ? prev : next);
            }

            const pageHeight = document.documentElement.scrollHeight;
            const thumbBottom = ((window.scrollY + window.innerHeight) / pageHeight) * window.innerHeight;
            let nextActive = 0;
            sections.forEach((el, i) => {
                if (el && el.getBoundingClientRect().top <= thumbBottom) nextActive = i;
            });
            setActiveIndex(nextActive);
            setFrosted(frostSection ? frostSection.getBoundingClientRect().top <= 0 : false);
            setMeasured(true);
        };

        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);

        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, [items, lightSectionId, frostSectionId, heroHeight]);

    useEffect(() => {
        if (!measured) return;
        const id = requestAnimationFrame(() => setAnimate(true));
        return () => cancelAnimationFrame(id);
    }, [measured]);

    useEffect(() => {
        const item = itemRefs.current[activeIndex];
        if (item) setPointerTop(item.offsetTop + item.offsetHeight / 2);
    }, [activeIndex, barHeight]);

    return (
        <div
            ref={barRef}
            style={{ '--nav-top': `calc(min(${heroHeight}px, 100svh) - ${NAV_GAP}px)`, '--bar-h': `${barHeight}px`, '--nav-right': NAV_RIGHT } as React.CSSProperties}
            className={`sticky top-0 -mt-(--bar-h) lg:fixed lg:mt-0 z-10 flex justify-center px-[12px] lg:top-(--nav-top) lg:left-auto lg:right-(--nav-right) lg:-translate-y-full lg:p-0 ${animate ? 'transition duration-300' : 'transition-opacity duration-150'} ${measured ? 'opacity-100' : 'opacity-0 pointer-events-none'} ${frosted ? 'bg-[#80758c]/60' : 'bg-[#80758c]'} backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none`}
        >
            <ul className='flex lg:flex-wrap justify-center items-center lg:w-[120px] gap-[16px] lg:gap-0'>
                {items.map((item, i) => {
                    const isActive = i === activeIndex;
                    return <li key={item.text} ref={(el) => { itemRefs.current[i] = el; }} className={`ff-poppins flex flex-1 lg:flex-none justify-center lg:justify-end lg:text-right lg:w-full lg:pr-3 xl:pr-4 lg:border-r-2 ${animate ? 'transition-colors duration-300' : ''} ${inverted[i] ? 'lg:border-white border-[#7B7B7B]' : 'border-[#7B7B7B]'}`}>
                        <Link href={item.url} onClick={() => setActiveIndex(i)} aria-current={isActive ? 'true' : undefined } className={`${animate ? 'transition-colors duration-300' : ''} text-[12px] ${styles['nav-link']} md:text-base ${isActive ? 'text-white font-semibold' : 'text-white/80'} w-full lg:w-auto text-center lg:px-[0px] py-[14px] lg:py-[2px] lg:text-xs xl:text-sm ${inverted[i] ? 'lg:text-white' : 'lg:text-[#434343]'}`}>{item.text}</Link>
                    </li>
                })}
            </ul>
            {pointerTop !== null && (
                <span aria-hidden style={{ top: pointerTop }} className={`hidden lg:block absolute left-[calc(100%-1px)] ${animate ? 'transition-[top] duration-300' : ''}`}>
                    <span className={`absolute left-0 top-0 h-[2px] w-[calc(var(--nav-right)+1px)] -translate-y-1/2 ${animate ? 'transition-colors duration-300' : ''} ${inverted[activeIndex] ? 'bg-white' : 'bg-[#7B7B7B]'}`} />
                    <span className={`absolute left-0 top-0 lg:size-[10px] xl:size-[12px] -translate-x-1/2 -translate-y-1/2 rotate-45 ${animate ? 'transition-colors duration-300' : ''} ${inverted[activeIndex] ? 'bg-[#ffffff]' : 'bg-[#145D76]'}`} />
                </span>
            )}
        </div>
    );
}
