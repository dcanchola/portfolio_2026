import styles from './ProjectCard.module.scss';

// bgCorner: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
export default function ProjectCard({ title, description, imageUrl, categories, bgCorner = 'top-left', visible = false, index = 0 }) {
    return (
        <div
            className={`col-span-4 ${styles.card} ${visible ? styles.visible : ''}`}
            style={{ transitionDelay: `${index * 300}ms` }}
        >
            <div className={`p-[24px] ${styles.background}`}>
                <span className={`${styles.triangle} ${styles[bgCorner]}`} aria-hidden />
                <div className={styles.imgContainer}>
                    <img src={imageUrl} alt={title} className={styles.image} />
                </div>
            </div>
        </div>
    )
}
