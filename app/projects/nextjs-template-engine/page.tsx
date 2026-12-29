import Image from 'next/image';
import { projectMetadata } from '../projects';
import project2_1 from '@/public/project2_1.png';
import project2_2 from '@/public/project2_2.png';
import project2_3 from '@/public/project2_3.png';
import project2_4 from '@/public/project2_4.png';

const layoutImages = [
    { src: project2_1, alt: 'Trellis feature page layout' },
    { src: project2_2, alt: 'Bluesky integration page layout' },
    { src: project2_3, alt: 'Influencer Marketing Reports feature page layout' },
    { src: project2_4, alt: 'Influencer Marketing Meta Advertising integrations page layout' },
]

export const metadata = projectMetadata('nextjs-template-engine');

export default function NextJSTemplateEngine() {
    return (
        <div className='pt-[32px] text-lg md:text-xl leading-[1.6] opacity-100 starting:opacity-0 transition-opacity duration-[1s] ease-out delay-[0.6s]'>
            <p className='font-medium'>Sprout&nbsp;Social | 2026</p>
            <p className='pt-[24px] w-full md:w-[86%]'><span className='font-medium'>Project Driver</span>: Charles Worman / <span className='font-medium'>Workflow Owner</span>: Rebecca Dole / <span className='font-medium'>Design</span>: Susan Densa / <span className='font-medium'>Copy Generation (AI-led)</span>: Stanton Valentino / <span className='font-medium'>Development</span>: Danielle Canchola (Development) & Joey Reyes (Reviewer/Support)</p>
            <div className='flex flex-col items-start'>
                <a href='https://sproutsocial.com/ai/features/ai-agent/' className='inline-block font-medium pt-[24px] text-[#176a86]'>Trellis feature page →</a>
                <a href='https://sproutsocial.com/influencer-marketing/integrations/meta-advertising/' className='inline-block font-medium pt-[6px] text-[#176a86]'>Meta Advertising integration page →</a>
                <a href='https://sproutsocial.com/newswhip/integrations/' className='inline-block font-medium pt-[6px] text-[#176a86]'>NewsWhip integrations directory page →</a>
            </div>
            <p className='font-medium pt-[40px]'>Overview</p>
            <p className='pt-[24px]'>In September 2025, Sprout&nbsp;Social's Brand Creative team set out to build a set of Influencer Marketing pages, each targeting high-intent search keywords. Most visitors would find the pages through organic search.</p>
            <p className='pt-[24px]'>The goals were to grow traffic and conversions, increase Sprout's share of voice, and fill gaps in Sprout's influencer marketing content.</p>
            <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mt-[40px]'>
                {layoutImages.map(({ src, alt }) => (
                    <Image key={alt} src={src} alt={alt} sizes='(min-width: 1280px) 262px, (min-width: 768px) 25vw, 100vw' className='rounded-2xl w-full aspect-[2/3] object-cover object-top' />
                ))}
            </div>
            <p className='font-medium pt-[40px]'>My role</p>
            <p className='pt-[24px]'>I built the Next.js templates for these pages, along with directory pages that house each group of pages. Development started in October 2025 with a single template with customizable components to support four layout types, managed through Contentful, the marketing site's CMS.</p>
            <p className='pt-[24px]'>By March 2026, the team needed to publish pages faster, so I revisited the template build to make some improvements. I split the four layouts into separate components so each could be customized as the templates grew. I also rewrote them in TypeScript, which the team was gradually adopting across the marketing site.</p>
            <p className='font-medium pt-[40px]'>Results</p>
            <p className='pt-[24px]'>The team has built more than 45 pages from these templates since the project began. New pages are put together from existing layouts instead of being built from scratch, so the team has been able to release them rapidly and efficiently in batches as needs arise.</p>
            <p className='font-medium pt-[40px]'>Performance update</p>
            <p className='pt-[24px]'>In April 2026, alongside a new round of template work, I ran a performance audit of the templates and made these improvements:</p>
            <ul className='pt-[24px] list-disc pl-10 md:pl-12'>
                <li><span className='font-medium'>Hero image</span>: removed a duplicate render of the hero image, preloaded it, and told the browser to fetch it first. This alone made the main content appear about 100ms faster.</li>
                <li><span className='font-medium'>Lazy-loaded components</span>: the sign-up form and the FAQ accordion now load separately from the rest of the page, and the form loads only in the browser.</li>
                <li><span className='font-medium'>Leaner layouts</span>: each page now loads only the code for the layout it uses, not every layout.</li>
                <li><span className='font-medium'>Faster builds</span>: content requests to the CMS now run in parallel and fetch fewer levels of linked content, which shortened build times.</li>
            </ul>
             <p className='pt-[24px]'>At the time of the audit, the pages' Lighthouse performance scores rose from roughly 84–88 to 88–91. The Largest Contentful Paint dropped from about 1.4–1.5 seconds to about 1.0 second.</p>
        </div>
    );
}