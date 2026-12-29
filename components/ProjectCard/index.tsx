import styles from './ProjectCard.module.scss';
import Link from 'next/link';
import Image, { type StaticImageData } from 'next/image';

export type ProjectCardProps = {
    title: string,
    description: string,
    image: StaticImageData,
    bgCorner: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right',
    href: string,
    visible?: boolean,
    index?: number,
    compact?: boolean,
}

export default function ProjectCard({
    title,
    description,
    image,
    bgCorner,
    href,
    visible = false,
    index = 0,
    compact = false
}: ProjectCardProps) {
    return (
        <div
            className={`text-white ff-poppins ${styles.card} ${visible ? styles.visible : ''}`}
            style={{ transitionDelay: `${index * 300}ms` }}
        >
            <div className={`p-[18px] ${compact ? 'lg:p-[16px]' : 'lg:p-[30px]'} ${styles.background}`}>
                <span className={`${styles.triangle} ${styles[bgCorner]}`} aria-hidden />
                <div className={styles.imgContainer}>
                    <Link href={`/projects/${href}`}>
                        <Image
                            src={image}
                            alt={title}
                            sizes={compact ? '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw' : '(min-width: 640px) 50vw, 100vw'}
                            className={styles.image}
                        />
                    </Link>
                </div>
            </div>
            <h3 className='text-lg pt-[13px] font-medium'>{title}</h3>
            <p className='text-[13px] pt-[2px]'>{description}</p>
        </div>
    )
}
