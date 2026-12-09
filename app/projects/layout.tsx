import Link from 'next/link';
import styles from './layout.module.scss';

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col flex-1 font-sans"> 
            <div className='w-full h-full'>
                <div className='bg-[#F4F5F5] h-full'>
                    <section className='max-w-7xl m-auto md:px-10 py-[24px] sm:py-[80px] lg:py-[120px] xl:py-[60px] ff-poppins opacity-100 starting:opacity-0 transition-opacity duration-[0.5s] ease-out'>
                        <Link href='/' className='text-[#3b95cb]'>← Back to home</Link>
                        <div className='flex items-center gap-3 md:gap-5 px-6 md:px-0 pt-[60px] opacity-100 starting:opacity-0 transition-opacity duration-[0.8s] ease-out'>
                            <span className={`flex-1 h-px bg-[#8a8a8a] ${styles.lineLeft}`} aria-hidden />
                            <img src='/aqua_diamond.svg' alt='' aria-hidden className={`w-4 h-4 md:w-6 md:h-6 ${styles.diamondLeft}`} />
                            <h1 className='ff-prata text-[#434343] text-2xl md:text-4xl lg:text-[40px] text-center'>SPROUT SOCIAL HOMEPAGE</h1>
                            <img src='/aqua_diamond.svg' alt='' aria-hidden className={`w-4 h-4 md:w-6 md:h-6 ${styles.diamondRight}`} />
                            <span className={`flex-1 h-px bg-[#8a8a8a] ${styles.lineRight}`} aria-hidden />
                        </div>
                        {children}
                    </section>
                </div>
            </div>
        </div>
    );
}