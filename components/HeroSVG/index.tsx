import { readFileSync } from 'node:fs';
import path from 'node:path';
import { preload } from 'react-dom';
import styles from './HeroSVG.module.scss';

const readSvg = (file: string) => readFileSync(path.join(process.cwd(), 'components/HeroSVG', file), 'utf8');
const desktopSvg = readSvg('hero-desktop.svg');
const mobileSvg = readSvg('hero-mobile.svg');

export default function HeroSVG() {
  preload('/hero_photo.webp', { as: 'image', fetchPriority: 'high' });

  return (
    <div className={styles.container} role="img" aria-label="Diamond lockup with photo of Danielle Canchola">
      <div className={styles.desktop} aria-hidden dangerouslySetInnerHTML={{ __html: desktopSvg }} />
      <div className={styles.mobile} aria-hidden dangerouslySetInnerHTML={{ __html: mobileSvg }} />
    </div>
  );
}
