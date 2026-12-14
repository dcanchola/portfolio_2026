import Link from 'next/link';
import ProjectHeader from './ProjectHeader';

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col flex-1 font-sans">
            <div className='w-full h-full'>
                <div className='bg-[#F4F5F5] h-full'>
                    <section className='max-w-7xl m-auto md:px-10 lg:px-30 py-[24px] sm:py-[80px] lg:py-[120px] xl:py-[60px] ff-poppins opacity-100 starting:opacity-0 transition-opacity duration-[0.5s] ease-out'>
                        <Link href='/' className='text-[#3b95cb]'>← Back to home</Link>
                        <ProjectHeader />
                        {children}
                    </section>
                </div>
            </div>
        </div>
    );
}
