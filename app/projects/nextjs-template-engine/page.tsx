import Link from 'next/link';

const imgAltText: Record<number, string> = {
    1: 'Trellis feature page layout',
    2: 'Bluesky integration page layout',
    3: 'Influencer Marketing Reports feature page layout',
    4: 'Influencer Marketing Meta Advertising integrations page layout',
}

export default function NextJSTemplateEngine() {
    return (
        <div className='pt-[32px] text-xl leading-[1.6] opacity-100 starting:opacity-0 transition-opacity duration-[1s] ease-out delay-[0.6s]'>
            <p className='font-medium'>Sprout Social | 2026</p>
            <p className='pt-[24px] w-[70%]'><span className='font-medium'>Workflow Owner</span>: Rebecca Dole / <span className='font-medium'>Design</span>: Susan Densa / <span className='font-medium'>Copy</span>: Raneq Barber / <span className='font-medium'>Development</span>: Danielle Canchola / <span className='font-medium'>Analytics</span>: Amy Marks</p>
            <div className='flex flex-col items-start'>
                <a href='https://sproutsocial.com/ai/features/ai-agent/' className='inline-block font-medium pt-[24px] text-[#3b95cb]'>Trellis feature page →</a>
                <a href='https://sproutsocial.com/influencer-marketing/integrations/meta-advertising/' className='inline-block font-medium pt-[6px] text-[#3b95cb]'>Meta Advertising integration page →</a>
                <a href='https://sproutsocial.com/newswhip/integrations/' className='inline-block font-medium pt-[6px] text-[#3b95cb]'>NewsWhip integrations directory page →</a>
            </div>
            <p className='font-medium pt-[40px]'>Overview</p>
            <p className='pt-[24px]'>In September 2025, Sprout Social's Brand Creative team set out to build a set of Influencer Marketing pages, each targeting high-intent search keywords. Most visitors would find the pages through organic search.</p>
            <p className='pt-[24px]'>The goals were to grow traffic and conversions, increase Sprout's share of voice, and fill gaps in Sprout's influencer marketing content.</p>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-6 mt-[40px]'>
                {[1, 2, 3, 4].map((n) => (
                    <img key={n} src={`/project2_${n}.png`} alt={imgAltText[n]} className='rounded-2xl w-full aspect-[2/3] object-cover object-top' />
                ))}
            </div>
            <p className='font-medium pt-[40px]'>My role</p>
            <p className='pt-[24px]'>I built the Next.js templates for these pages, along with directory pages that house each group of pages. Development started in October 2025 with a single template with customizable components to support four layout types, managed through Contentful, the marketing site's CMS.</p>
            <p className='pt-[24px]'>By March 2026, the team needed to publish pages faster, so I revisited the template build to make some improvements. I split the four layouts into separate components so each could be customized as the templates grew. I also rewrote them in TypeScript, which the team was gradually adopting across the marketing site.</p>
            <p className='font-medium pt-[40px]'>Results</p>
            <p className='pt-[24px]'>The team has built more than 45 pages from these templates since the project began. New pages are put together from existing layouts instead of being built from scratch, so the team has been able to release them rapidly and efficiently in batches as needs arise.</p>
        </div>
    );
}