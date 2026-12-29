import type { Metadata } from 'next';
import { type ProjectCardProps } from '@/components/ProjectCard';
import project1Img from '@/public/project1_img.png';
import project2Img from '@/public/project2_img.png';
import project3Img from '@/public/project3_img.png';

export type Project = Omit<ProjectCardProps, 'visible' | 'index' | 'compact'> & {
  summary: string,
};

export const projects: Project[] = [
  {
    title: 'Sprout Social Homepage',
    description: 'Sprout Social | 2025',
    summary: "Front-end development of Sprout Social's redesigned marketing homepage in Next.js, plus a follow-up performance update.",
    image: project1Img,
    bgCorner: 'top-right',
    href: 'sprout-homepage',
  },
  {
    title: 'Next.js Template Engine',
    description: 'Sprout Social | 2026',
    summary: "Next.js templates and directory pages behind 45+ Sprout Social Influencer Marketing pages, managed through Contentful.",
    image: project2Img,
    bgCorner: 'bottom-right',
    href: 'nextjs-template-engine',
  },
  {
    title: '2026 Year in Review',
    description: 'Sprout Social | 2026',
    summary: "Front-end development of Sprout Social's 2026 Social Media Year in Review, bringing the marketing site's look to the WordPress blog.",
    image: project3Img,
    bgCorner: 'bottom-left',
    href: '2026-year-in-review',
  },
];

export function projectMetadata(href: string): Metadata {
  const project = projects.find((p) => p.href === href);
  if (!project) throw new Error(`No project found for "${href}"`);

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: 'website',
      siteName: 'Danielle Canchola',
      images: [{ url: project.image.src, width: project.image.width, height: project.image.height, alt: project.title }],
    },
  };
}
