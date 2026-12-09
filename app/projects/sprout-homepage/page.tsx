import Link from 'next/link';

export default function SproutHomepage() {
    return (
        <div className='pt-[32px] text-xl leading-[1.6] opacity-100 starting:opacity-0 transition-opacity duration-[1s] ease-out delay-[0.6s]'>
            <p className='font-medium'>Sprout Social | 2025</p>
            <p className='pt-[24px] w-[70%]'><span className='font-medium'>Project Owner</span>: Charles Worman / <span className='font-medium'>UX</span>: Tippy Jackson / <span className='font-medium'>Copy</span>: Raneq Barber / <span className='font-medium'>Development</span>: Danielle Canchola / <span className='font-medium'>Analytics</span>: Amy Marks</p>
            <img src='/project1_1.png' alt='Sprout Social homepage' className='rounded-4xl mt-[40px]'/> 
        </div>
    );
}