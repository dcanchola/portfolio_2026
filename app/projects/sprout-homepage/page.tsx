import Link from 'next/link';

export default function SproutHomepage() {
    return (
        <div className='pt-[32px] text-xl leading-[1.6] opacity-100 starting:opacity-0 transition-opacity duration-[1s] ease-out delay-[0.6s]'>
            <p className='font-medium'>Sprout Social | 2025</p>
            <p className='pt-[24px] w-[70%]'><span className='font-medium'>Project Owner</span>: Charles Worman / <span className='font-medium'>UX</span>: Tippy Jackson / <span className='font-medium'>Copy</span>: Raneq Barber / <span className='font-medium'>Development</span>: Danielle Canchola / <span className='font-medium'>Analytics</span>: Amy Marks</p>
            <a href='https://sproutsocial.com' className='inline-block font-medium pt-[24px] text-[#3b95cb]'>Sprout Social homepage →</a>
            <img src='/project1_1.png' alt='Sprout Social homepage' className='rounded-4xl mt-[40px]'/> 
            <p className='font-medium pt-[40px]'>Overview</p>
            <p className='pt-[24px]'>In May 2025, Sprout Social's Brand Creative team started redesigning the homepage of the company's marketing site. The goal was a simpler page that would turn more visitors into free trials and demo requests.</p>
            <p className='font-medium pt-[40px]'>My role</p>
            <p className='pt-[24px]'>I joined the project at the development kickoff in July, after the team had finished UX discovery, copy, wireframes and design. I built the page in Next.js, working in sprints, and developed components including the product carousel and the pricing cards.</p>
            <img src='/project1_2.png' alt='Sprout Social homepage' className='rounded-4xl mt-[40px]'/> 
            <p className='font-medium pt-[40px]'>Results</p>
            <p className='pt-[24px]'>The new homepage launched on August 18, 2025. In October 2025, homepage views and engaged sessions from visitors coming directly to the site reached a two-year high. The team credited the redesign and the trial email sign-up built into the page.</p>
        </div>
    );
}