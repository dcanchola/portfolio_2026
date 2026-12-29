import { type Job } from '@/app/resume';

export default function ResumeEntry({ dates, title, company, bullets }: Job) {
    const titleWords = title.split(' ');
    const lastWord = titleWords.pop();

    return (
        <div className='col-span-4 sm:col-span-12 grid grid-cols-1 sm:grid-cols-[160px_1fr] 3xl:grid-cols-[214px_1fr] gap-x-6 lg:gap-x-10'>
            <div>
                <p className='font-medium text-lg pb-[6px] sm:pb-0'>{dates}</p>
            </div>
            <div>
                <p className='pb-4 text-lg font-medium'>
                    {titleWords.join(' ')} <span className='whitespace-nowrap'>{lastWord}&nbsp;&nbsp;<span aria-hidden className='inline-block size-[0.373em] mx-[0.175em] rotate-45 bg-current align-middle' /></span>
                    <span className='sr-only'>,</span>&nbsp; {company}
                </p>
                <ul className='list-disc pl-5'>
                    {bullets.map((bullet) => (
                        <li key={bullet} className='pb-2 last:pb-0 leading-[1.6]'>{bullet}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
