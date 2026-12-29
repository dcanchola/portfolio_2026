import styles from './HeroSVG.module.scss';

export default function HeroSVG() {
  return (
    <div className={styles.container}>
      <picture>
        <source media="(min-width: 768px)" srcSet="/hero_image.svg" />
        <img
          src="/hero_image_small.svg"
          alt="Diamond lockup with photo of Danielle Canchola"
          fetchPriority="high"
          className={styles.img}
        />
      </picture>
    </div>
  );
}
