import styles from './ProjectCard.module.scss';
import Link from 'next/link';

export type ProjectCardProps = {
    title: string,
    description: string,
    imageUrl: string,
    categories: Array<string>,
    bgCorner: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right',
    href: string,
    visible?: boolean,
    index?: number,
}

export default function ProjectCard({ 
    title, 
    description, 
    imageUrl, 
    categories, 
    bgCorner, 
    href, 
    visible = false, 
    index = 0 
}: ProjectCardProps) {
    return (
        <div
            className={`col-span-6 text-white ff-poppins ${styles.card} ${visible ? styles.visible : ''}`}
            style={{ transitionDelay: `${index * 300}ms` }}
        >
            <div className={`p-[18px] lg:p-[30px] ${styles.background}`}>
                <span className={`${styles.triangle} ${styles[bgCorner]}`} aria-hidden />
                <div className={styles.imgContainer}>
                    <Link href={`/projects/${href}`}>
                        <img src={imageUrl} alt={title} className={styles.image} />
                    </Link>
                </div>
            </div>
            <h3 className='text-lg pt-[13px] font-medium'>{title}</h3>
            <p className='text-[13px] pt-[2px]'>{description}</p>
        </div>
    )
}
