'use client';
import { useRef } from 'react';
import { useInView } from '@/app/hooks/useInView';
import ProjectCard, { type ProjectCardProps } from '@/components/ProjectCard';

type ProjectGridProps = {
    projects: Omit<ProjectCardProps, 'visible' | 'index' | 'compact'>[],
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
    const gridRef = useRef<HTMLDivElement>(null);
    const inView = useInView(gridRef);
    const threeColumns = projects.length % 2 === 1;

    return (
        <div ref={gridRef} className={`grid grid-cols-1 sm:grid-cols-2 gap-6 ${threeColumns ? 'lg:grid-cols-3' : ''}`}>
            {projects.map((project, index) => (
                <ProjectCard {...project} key={project.href} visible={inView} index={index} compact={threeColumns} />
            ))}
        </div>
    );
}
