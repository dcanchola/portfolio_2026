"use client";
import { useRef } from 'react';
import Navigation from '@/components/Navigation';
import Button from '@/components/Button';
import HeroSVG from '@/components/HeroSVG';
import { useAnimateDiamonds } from './hooks/useAnimateDiamonds';
import { useOutlineDiamondSize } from './hooks/useOutlineDiamondSize';
import { useInView } from './hooks/useInView';
import ProjectCard, { type ProjectCardProps } from '@/components/ProjectCard';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const outlineSize = useOutlineDiamondSize(containerRef);
  const portfolioRef = useRef<HTMLElement>(null);
  const portfolioInView = useInView(portfolioRef);
  const heroRef = useRef<HTMLElement>(null);

  const navigation = [
    {
      text: 'HELLO',
      url: '/',
    },
    {
      text: 'PORTFOLIO',
      url: '#portfolio',
    },
    {
      text: 'RESUME',
      url: '#resume',
    },
    {
      text: 'CONTACT',
      url: '#contact',
    },
  ];

  const projectCards: Omit<ProjectCardProps, 'visible' | 'index'>[] = [
    {
      title: 'Sprout Social Homepage',
      description: 'Sprout Social | 2025',
      imageUrl: '/project1_img.png',
      categories: ['Next.js'],
      bgCorner: 'top-right',
      href: 'sprout-homepage',
    },
    {
      title: 'Next.js Template Engine',
      description: 'Sprout Social | 2026',
      imageUrl: '/project2_img.png',
      categories: ['Next.js'],
      bgCorner: 'bottom-right',
      href: 'nextjs-template-engine',
    },
    {
      title: '2026 Year in Review',
      description: 'Sprout Social | 2026',
      imageUrl: '/project3_img.png',
      categories: ['Next.js'],
      bgCorner: 'bottom-left',
      href: '2026-year-in-review',
    }
  ];

  useAnimateDiamonds(containerRef);

  return (
    <div className="flex flex-col flex-1 font-sans"> 
      <main className='w-full h-full'>
        <div className='bg-[#F4F5F5] lg:overflow-clip'>
          {/* Hero Section */}
          <section ref={heroRef} className='max-w-7xl m-auto md:px-10 py-[24px] pb-[80px] sm:py-[80px] md:pt-[120px] md:pb-[144px] lg:py-[88px] lg:px-[140px] hero-section'>
            <div className='grid grid-cols-4 md:grid-cols-12 md:gap-6 md:gap-0 pt-[70px] sm:pt-[80px] md:pt-[0px]'>
              <div className='col-span-4 md:col-span-8 order-2 md:order-1'>
                <HeroSVG ref={containerRef} />
              </div>
              <div className='col-span-4 md:col-span-4 md:col-start-9 flex items-center justify-end text-[#434343] order-1 md:order-2 -mb-[90px] md:-mb-[0px]'>
                <div className='pr-8 py-5 md:pr-0 relative opacity-100 starting:opacity-0 transition-opacity duration-[2s] ease-out'>
                  <h1 className='ff-prata text-5xl xl:text-[72px] lg:text-[64px] md:text-5xl text-right'>DANIELLE<br/>CANCHOLA</h1>
                  <p className='ff-poppins text-l xl:text-[21px] lg:text-[21px] md:text-lg text-right pt-4 pl-0 md:pl-6 xl:pl-16 max-w-[70%] md:max-w-[100%] ml-auto hero-description'>Hi! I'm a front-end web engineer based in Chicago, IL.</p>
                  <div className='pt-4 md:pt-6 pl-10 flex justify-end'>
                    <Button href='#portfolio'>VIEW PORTFOLIO</Button>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <Navigation items={navigation} lightSectionRef={heroRef} frostSectionRef={portfolioRef}></Navigation>
          {/* Portfolio Section */}
          <section id='portfolio' ref={portfolioRef} className='bg-[#7A6C82]'>
            <div className='max-w-7xl m-auto px-6 md:px-10 pb-12 md:pb-20 lg:px-[140px]'>
              <h2 className='ff-prata text-white text-center pb-6 md:pb-10 lg:pb-12 pt-12 md:pt-20 text-2xl md:text-3xl lg:text-4xl'>FEATURED WORK</h2>
              <div className='grid grid-cols-4 sm:grid-cols-12 gap-6'>
                {projectCards.map((project, index) => (
                  <ProjectCard title={project.title} description={project.description} imageUrl={project.imageUrl} categories={project.categories} key={index} bgCorner={project.bgCorner} href={project.href} visible={portfolioInView} index={index} />
                ))}
              </div>
            </div>
          </section>
          {/* Resume Section */}
          <section id='resume' className='bg-[#3E3B51]'>
            <div className='max-w-7xl m-auto px-6 md:px-10 pb-12 md:pb-25 grid sm:grid-cols-12'>
              <h2 className='ff-prata text-white text-center pb-6 md:pb-10 lg:pb-12 pt-12 md:pt-25 text-left text-2xl md:text-3xl lg:text-4xl col-start-2 col-span-10'>RESUME</h2>
              <div className='grid grid-cols-4 sm:grid-cols-12 gap-[32px] text-white ff-poppins col-start-2 col-span-10'>
                <div className='col-span-4 sm:col-span-12 grid grid-cols-4 sm:grid-cols-12'>
                  <div className='col-span-2'>
                    <p className='font-medium text-lg pb-[6px] md:pb-[0px]'>2022 - Present</p>
                  </div>
                  <div className='col-span-9 lg:pl-[32px]'>
                    <p className='pb-4 text-lg font-medium'>Core Web Engineer&nbsp;&nbsp;◆&nbsp;&nbsp;Sprout Social</p>
                    <ul className='list-disc pl-5'>
                      <li className='pb-2 leading-[1.6]'>Drove front-end implementation of a marketing site homepage redesign, collaborating with cross-functional teams to achieve 81% trial and 20% demo conversion rates</li>
                      <li className='pb-2 leading-[1.6]'>Developed reusable template engine to support a large-scale suite of integration pages, enabling scalable page creation and accelerating rollout.</li>
                      <li className='pb-2 leading-[1.6]'>Championed the rebuild of the marketing site navigation system, unifying multiple navigation variants while introducing TypeScript, automated testing, and performance optimizations</li>
                      <li className='pb-2 leading-[1.6]'>Led web performance initiatives by establishing best practices and guiding the team toward more efficient development workflows</li>
                      <li>Paired with fellow web engineers to identify and fix production bugs by participating in the team’s on-call support rotation</li>
                    </ul>
                  </div>
                </div>
                <div className='col-span-4 sm:col-span-12 grid grid-cols-4 sm:grid-cols-12 lg:gap-[24px]'>
                  <div className='col-span-2'>
                    <p className='font-medium text-lg pb-[6px] md:pb-[0px]'>2017 - 2022</p>
                  </div>
                  <div className='col-span-9 lg:pl-[32px]'>
                    <p className='pb-4 text-lg font-medium'>Senior Interactive Developer&nbsp;&nbsp;◆&nbsp;&nbsp;TBWA\WorldHealth</p>
                    <ul className='list-disc pl-5'>
                      <li className='pb-2 leading-[1.6]'>Developed and maintained client websites, web applications, and digital marketing assets for large-scale pharmaceutical campaigns and conferences</li>
                      <li className='pb-2 leading-[1.6]'>Utilized HTML, CSS, Javascript, and JS frameworks to replicate pixel-perfect design mockups</li>
                      <li className='pb-2 leading-[1.6]'>Took ownership of all agency digital assignments for designated brands and product launches</li>
                      <li className='pb-2 leading-[1.6]'>Ran quality assurance tests and debugging to ensure cross-browser and cross-device functionality</li>
                      <li>Collaborated with Project Managers across multiple brands and geographies to improve digital outreach and workflows</li>
                    </ul>
                  </div>
                </div>
                <div className='col-span-4 sm:col-span-12 grid grid-cols-4 sm:grid-cols-12'>
                  <div className='col-span-2 text-lg pb-[6px] md:pb-[0px]'>
                    <p className='font-medium'>2017</p>
                  </div> 
                  <div className='col-span-9 lg:pl-[32px]'>
                    <p className='pb-4 text-lg font-medium'>Communication Technology Intern&nbsp;&nbsp;◆&nbsp;&nbsp;The Walt Disney Company</p>
                    <ul className='list-disc pl-5'>
                      <li className='pb-2 leading-[1.6]'>Provided technology support for Walt Disney Parks & Resorts Public Aﬀairs, including web, content management systems, and intranet</li>
                      <li className='pb-2 leading-[1.6]'>Posted content to WDP&R intranet, ensuring sites were up-to-date</li>
                      <li>Created intranet analytics reports to document webpage performance</li>
                    </ul>
                  </div>
                </div>
                <div className='col-span-4 sm:col-span-12 grid grid-cols-4 sm:grid-cols-12'>
                  <div className='col-span-2 text-lg pb-[6px] md:pb-[0px]'>
                    <p className='font-medium'>2016</p>
                  </div>
                  <div className='col-span-9 lg:pl-[32px]'>
                    <p className='pb-4 text-lg font-medium'>Web Developer Intern&nbsp;&nbsp;◆&nbsp;&nbsp;Leo Burnett</p>
                    <ul className='list-disc pl-5'>
                      <li className='pb-2 leading-[1.6]'>Developed internal and external client websites using CMS and templating engines</li>
                      <li>Produced wireframes and UI prototypes for internal web projects with an Agile approach</li>
                    </ul>
                  </div>
                </div>
                <div className='col-span-4 sm:col-span-12'>
                  <a href="/Danielle_Canchola_Resume.pdf" className='underline text-[#bbecff]'>View PDF version</a>
                </div>
              </div>
            </div>
          </section>
          {/* Contact Section */}
          <section id='contact' className='bg-[#2c293e] px-[24px] pt-[60px] pb-[100px] md:py-[80px]'>
            <div className='max-w-2xl m-auto text-white text-center'>
              <h2 className='ff-prata text-white text-center pb-6 md:pb-10 lg:pb-6 text-2xl md:text-3xl lg:text-4xl'>LET'S CONNECT</h2>
              <p className='ff-poppins text-lg'>Thanks for visiting! I’m always happy to talk about building for the web. Reach out via <a href='mailto:decanchola@gmail.com' className='text-[#bbecff] underline'>email</a> or find me on the networks below:</p>
              <ul className='flex flex-nowrap justify-center gap-[16px] pt-[24px]'>
                <li><a href='https://www.linkedin.com/in/danielle-canchola/'><img src='/InBug-white.png' width='32'/></a></li>
                <li><a href='https://github.com/dcanchola'><img src='/GitHub_Invertocat_White.png' width='32'/></a></li>
              </ul>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
