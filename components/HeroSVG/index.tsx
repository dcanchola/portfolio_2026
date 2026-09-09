import { forwardRef } from 'react';
import styles from './HeroSVG.module.scss';

const HeroSVG = forwardRef<HTMLDivElement>((props, ref) => {
  return (
    <div ref={ref} className={styles.container}>
      <img
        src="/hero_image_small.svg"
        alt="Hero image"
        className={`${styles.img} block md:hidden -mt-[75px]`}
      />
      <object
        type="image/svg+xml"
        data="/hero_image.svg"
        width="700"
        height="1000"
        className={`${styles.object} hidden md:block`}
        aria-label="Animated Hero Image Logo"
      />
    </div>
  );
});

HeroSVG.displayName = 'HeroSVG';

export default HeroSVG;
