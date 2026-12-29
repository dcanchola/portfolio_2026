'use client';
import { useRef } from 'react';
import { useAnimateDiamonds } from '@/app/hooks/useAnimateDiamonds';
import styles from './HeroSVG.module.scss';

export default function HeroSVG() {
  const containerRef = useRef<HTMLDivElement>(null);
  useAnimateDiamonds(containerRef);

  return (
    <div ref={containerRef} className={styles.container}>
      <img
        src="/hero_image_small.svg"
        alt="Diamond lockup with photo of Danielle Canchola"
        className={`${styles.img} block md:hidden`}
      />
      <object
        type="image/svg+xml"
        data="/hero_image.svg"
        width="700"
        height="1000"
        className={`${styles.object} hidden md:block`}
        aria-label="Diamond lockup with photo of Danielle Canchola"
      />
    </div>
  );
}
