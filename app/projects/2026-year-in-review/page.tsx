import Image from 'next/image';
import { projectMetadata } from '../projects';
import project3_1 from '@/public/project3_1.png';
import project3_2 from '@/public/project3_2.png';
import project3_3 from '@/public/project3_3.png';
import project3_4 from '@/public/project3_4.png';
import project3_5 from '@/public/project3_5.png';

export const metadata = projectMetadata('2026-year-in-review');

export default function YearInReview() {
    return (
        <div className='pt-[32px] text-lg md:text-xl leading-[1.6] opacity-100 starting:opacity-0 transition-opacity duration-[1s] ease-out delay-[0.6s]'>
            <p className='font-medium'>Sprout&nbsp;Social | 2026</p>
            <p className='pt-[24px] w-full md:w-[85%]'><span className='font-medium'>Project Owner</span>: Savanna Sargent / <span className='font-medium'>Brand Creative Design</span>: Katie Powell, Justin Vinalon, Patrick Olson, Michelle Grano / <span className='font-medium'>Promo Copy</span>: Grace Pastore, Kathleen Mirabal / <span className='font-medium'>Development</span>: Danielle Canchola / <span className='font-medium'>Analytics and Tracking</span>: Amy Marks / <span className='font-medium'>Lead Capture</span>: Farhana Majid</p>
            <a href='https://sproutsocial.com/insights/data/social-media-year-in-review/' className='inline-block font-medium pt-[24px] text-[#176a86]'>2026 Year in Review page →</a>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-[24px] mt-[40px]'>
                <Image src={project3_1} alt='2026 Social Media Year in Review page' sizes='(min-width: 1280px) 357px, (min-width: 768px) 33vw, 100vw' loading='eager' className='rounded-2xl w-full'/>
                <Image src={project3_2} alt='2026 Social Media Year in Review page' sizes='(min-width: 1280px) 357px, (min-width: 768px) 33vw, 100vw' loading='eager' className='rounded-2xl w-full'/>
                <Image src={project3_3} alt='2026 Social Media Year in Review page' sizes='(min-width: 1280px) 357px, (min-width: 768px) 33vw, 100vw' loading='eager' className='rounded-2xl w-full'/>
            </div>
            <p className='font-medium pt-[40px]'>Overview</p>
            <p className='pt-[24px]'>The 2026 Social Media Year in Review is a landing page on Insights, Sprout&nbsp;Social's blog. It recaps the year's research on how consumers and marketers used social media. Visitors can also pre-register for the upcoming 2027 content strategy report or sign up for a companion webinar.</p>
            <p className='font-medium pt-[40px]'>My role</p>
            <p className='pt-[24px]'>I developed the front end of the page. For this project, the design team tried something new: bringing the updated look of Sprout's Next.js marketing site to Insights, where that style had rarely been used. The Insights blog runs on WordPress and PHP and generally uses older Sprout branding. The marketing site's Next.js components can't run on WordPress, and the timeline was tight. I saw this as a good opportunity to use AI coding tools to help recreate those styles in the blog's Twig templates.</p>
            <p className='pt-[24px]'>With the help of AI tooling, I recreated several of the marketing site's Next.js components in the Twig template and set up Advanced Custom Fields for the page. These included "Custom HTML" fields where I could write my own HTML and styles for sections that deviated from the rest of the template.</p>
            <p className='pt-[24px]'>AI was also useful for helping me think through challenges as they came up. I used it to analyze our existing codebase and weigh trade-offs as I worked out how to bring the marketing site's styles to the blog.</p>
            <div className='flex flex-wrap items-center justify-center gap-[24px]'>
                <figure className='w-full flex flex-wrap justify-center mt-[40px]'>
                    <Image src={project3_4} alt='2026 Social Media Year in Review platforms chart' sizes='(min-width: 1280px) 952px, (min-width: 1024px) 85vw, 100vw' className='rounded-2xl w-full lg:w-[85%]'/>
                    <figcaption className='text-base pt-[16px] text-center'>Draggable chart displaying consumer demographics for social media platforms.</figcaption>
                </figure>
                <figure className='w-full flex flex-wrap justify-center mt-[16px] md:mt-[24px]'>
                    <Image src={project3_5} alt='2026 Social Media Year in Review video modal' sizes='(min-width: 1280px) 952px, (min-width: 1024px) 85vw, 100vw' className='rounded-2xl w-full lg:w-[85%]'/>
                    <figcaption className='text-base pt-[16px] text-center'>Modal containing a Wistia pop-up video from Sprout&nbsp;Social-hosted webinar.</figcaption>
                </figure>
            </div>
            <p className='font-medium pt-[40px]'>Outcome</p>
            <p className='pt-[24px]'>The page launched on time in December 2026. Its complex design, responsive layouts and innovative styles for the blog pushed our development and design teams to rethink how we work together. We refined our design review process and gained a clearer sense of what it takes to bring the marketing site's styles to the Insights blog.</p>
        </div>
    );
}