import { type ProjectCardProps } from '@/components/ProjectCard';
import project1Img from '@/public/project1_img.png';
import project2Img from '@/public/project2_img.png';
import project3Img from '@/public/project3_img.png';

export type Project = Omit<ProjectCardProps, 'visible' | 'index' | 'compact'>;

export const projects: Project[] = [
  {
    title: 'Sprout Social Homepage',
    description: 'Sprout Social | 2025',
    image: project1Img,
    bgCorner: 'top-right',
    href: 'sprout-homepage',
  },
  {
    title: 'Next.js Template Engine',
    description: 'Sprout Social | 2026',
    image: project2Img,
    bgCorner: 'bottom-right',
    href: 'nextjs-template-engine',
  },
  {
    title: '2026 Year in Review',
    description: 'Sprout Social | 2026',
    image: project3Img,
    bgCorner: 'bottom-left',
    href: '2026-year-in-review',
  },
];
