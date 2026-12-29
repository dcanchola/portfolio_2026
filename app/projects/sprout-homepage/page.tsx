import Image from 'next/image';
import { projectMetadata } from '../projects';
import project1_1 from '@/public/project1_1.png';
import project1_2 from '@/public/project1_2.png';

export const metadata = projectMetadata('sprout-homepage');

export default function SproutHomepage() {
    return (
        <div className='pt-[32px] text-lg md:text-xl leading-[1.6] opacity-100 starting:opacity-0 transition-opacity duration-[1s] ease-out delay-[0.6s]'>
            <p className='font-medium'>Sprout&nbsp;Social | 2025</p>
            <p className='pt-[24px] w-full md:w-[85%] lg:w-[70%]'><span className='font-medium'>Project Owner</span>: Charles Worman / <span className='font-medium'>UX</span>: Tippy Jackson / <span className='font-medium'>Copy</span>: Raneq Barber / <span className='font-medium'>Development</span>: Danielle Canchola / <span className='font-medium'>Analytics</span>: Amy Marks</p>
            <a href='https://sproutsocial.com' className='inline-block font-medium pt-[24px] text-[#176a86]'>Sprout&nbsp;Social homepage →</a>
            <Image src={project1_1} alt='Sprout&nbsp;Social homepage' sizes='(min-width: 1280px) 1120px, 100vw' loading='eager' className='rounded-2xl lg:rounded-3xl mt-[40px]'/>
            <p className='font-medium pt-[40px]'>Overview</p>
            <p className='pt-[24px]'>In May 2025, Sprout&nbsp;Social's Brand Creative team started redesigning the homepage of the company's marketing site. The goal was a simpler page that would turn more visitors into free trials and demo requests.</p>
            <p className='font-medium pt-[40px]'>My role</p>
            <p className='pt-[24px]'>I joined the project at the development kickoff in July, after the team had finished UX discovery, copy, wireframes and design. I built the page in Next.js, working in sprints, and developed components including the product carousel and the pricing cards.</p>
            <Image src={project1_2} alt='Sprout&nbsp;Social homepage' sizes='(min-width: 1280px) 1120px, 100vw' className='rounded-2xl lg:rounded-3xl mt-[40px]'/>
            <p className='font-medium pt-[40px]'>Results</p>
            <p className='pt-[24px]'>The new homepage launched on August 18, 2025. In October 2025, homepage views and engaged sessions from visitors coming directly to the site reached a two-year high. The team credited the redesign and the trial email sign-up built into the page.</p>
            <p className='font-medium pt-[40px]'>Performance update</p>
            <p className='pt-[24px]'>The homepage went through several more versions after launch. In September 2026, the team brought back the August 2025 page as it had delivered the strongest results. Immediately following the relaunch, I reviewed the page's performance and made the following improvements:</p>
            <ul className='pt-[24px] list-disc pl-10 md:pl-12'>
                <li><span className='font-medium'>Hero image</span>: the page had been preloading six hero images on every visit. I cut that to one, matched to the visitor's screen size, so the browser downloads only the image it will show.</li>
                <li><span className='font-medium'>Background collage</span>: images are now requested in a modern format and at the width they're displayed.</li>
                <li><span className='font-medium'>Navigation logos</span>: logos are now requested at the width they're displayed.</li>
            </ul>
            <p className='pt-[24px]'>At the time of the update, these changes raised the homepage's average Lighthouse performance score from 85 to 90.</p>
        </div>
    );
}