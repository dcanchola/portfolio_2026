"use client";
import { useRef } from 'react';
import Button from '@/components/Button';
import HeroSVG from '@/components/HeroSVG';
import { useAnimateDiamonds } from './hooks/useAnimateDiamonds';
import { useOutlineDiamondSize } from './hooks/useOutlineDiamondSize';
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const outlineSize = useOutlineDiamondSize(containerRef);

  const projectCards = [
    {
      title: 'GSAP-Powered Feature Pages',
      description: 'Sprout Social | 2024',
      imageUrl: '/project1_img.png',
      categories: ['NextJS', 'GSAP'],
    },
    {
      title: 'Scalable NextJS Template Engine',
      description: 'Sprout Social | 2026',
      imageUrl: '/project2_img.png',
      categories: ['NextJS'],
    },
    {
      title: 'Project 3',
      description: 'Description for Project 3',
      imageUrl: '/project1_img.png',
      categories: ['NextJS'],
    }
  ];

  useAnimateDiamonds(containerRef);

  return (
    <div className="flex flex-col flex-1 font-sans"> 
      <main className='w-full h-full'>
        <div className='bg-gradient-blue-darkest overflow-hidden'>
          {/* Hero Section */}
          <section className='max-w-7xl m-auto md:px-10 py-[24px] sm:py-[80px] lg:py-[120px] xl:py-[140px]'>
            <div className='grid grid-cols-4 md:grid-cols-12 md:gap-6 md:gap-0'>
              <div className='col-span-4 flex justify-end -mr-[18%] md:hidden'>
                <div
                  className='relative flex items-center justify-center'
                >
                  <img
                    src='/outline_diamond.svg'
                    alt=''
                    className='object-contain'
                    style={{ width: outlineSize.width, height: outlineSize.height }}
                  />
                </div>
              </div>
              <div className='col-span-4 md:col-span-8 order-2 md:order-1'>
                <HeroSVG ref={containerRef} />
              </div>
              <div className='col-span-4 md:col-span-4 md:col-start-9 flex items-center justify-end text-white order-1 md:order-2'>
                <div className='pr-8 py-5 md:pr-0 relative opacity-100 starting:opacity-0 transition-opacity duration-[2s] ease-out'>
                  <h1 className='ff-josefin-slab text-5xl xl:text-8xl lg:text-7xl md:text-6xl text-right'><span className='c-pink'>DANIELLE</span><br/>CANCHOLA</h1>
                  <p className='ff-nunito-sans text-l xl:text-3xl lg:text-2xl md:text-xl text-right pt-4 pl-10 max-w-[70%] md:max-w-[100%] ml-auto'>Hi! I'm a front-end web engineer based in Chicago, IL.</p>
                  <div className='pt-10 pl-10 flex justify-end'>
                    <Button variant='primary' href='#portfolio'>VIEW PORTFOLIO</Button>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Portfolio Section */}
          <section id='portfolio' className='bg-[linear-gradient(to_bottom,_rgba(214,0,200,0.2)_0%,_#090E38_38%,_#090E38_100%)]'>
            <div className='max-w-7xl m-auto px-6 md:px-10 pb-12 md:pb-20'>
              <h1 className='ff-josefin-slab text-white text-center pb-6 md:pb-10 lg:pb-12 pt-12 md:pt-20 text-left text-2xl md:text-3xl lg:text-4xl'>FEATURED WORK</h1>
              <div className='grid grid-cols-4 sm:grid-cols-12 gap-6'>
                {projectCards.map((project, index) => (
                  <ProjectCard title={project.title} description={project.description} imageUrl={project.imageUrl} categories={project.categories} key={index} />
                ))}
              </div>
            </div>
          </section>
          {/* Resume Section */}
          <section className='bg-[linear-gradient(225deg,_rgba(0,120,60,0.4)_0%,_rgba(0,120,60,0.4)_21%,_#03082F_100%)]'>
            <div className='max-w-7xl m-auto px-6 md:px-10 pb-12 md:pb-20'>
              <h1 className='ff-josefin-slab text-white text-center pb-6 md:pb-10 lg:pb-12 pt-12 md:pt-20 text-left text-2xl md:text-3xl lg:text-4xl'>RESUME</h1>
              <div className='grid grid-cols-4 sm:grid-cols-12 gap-6 text-white ff-nunito-sans'>
                <div className='col-span-4 sm:col-span-12 grid grid-cols-4 sm:grid-cols-12'>
                  <div className='col-span-2'>
                    <p>2022 - Present</p>
                  </div>
                  <div className='col-span-9 pb-8'>
                    <p className='pb-4 text-lg'>Core Web Engineer&nbsp;&nbsp;◆&nbsp;&nbsp;Sprout Social</p>
                    <ul className='list-disc pl-5 opacity-70'>
                      <li className='pb-2'>Drove front-end implementation of a marketing site homepage redesign, collaborating with cross-functional teams to achieve 81% trial and 20% demo conversion rates</li>
                      <li className='pb-2'>Developed reusable template engine to support a large-scale suite of integration pages, enabling scalable page creation and accelerating rollout.</li>
                      <li className='pb-2'>Championed the rebuild of the marketing site navigation system, unifying multiple navigation variants while introducing TypeScript, automated testing, and performance optimizations</li>
                      <li className='pb-2'>Led web performance initiatives by establishing best practices and guiding the team toward more efficient development workflows</li>
                      <li>Paired with fellow web engineers to identify and fix production bugs by participating in the team’s on-call support rotation</li>
                    </ul>
                  </div>
                </div>
                <div className='col-span-4 sm:col-span-12 grid grid-cols-4 sm:grid-cols-12'>
                  <div className='col-span-2'>
                    <p>2017 - 2022</p>
                  </div>
                  <div className='col-span-9 pb-8'>
                    <p className='pb-4 text-lg'>Senior Interactive Developer&nbsp;&nbsp;◆&nbsp;&nbsp;TBWA\WorldHealth</p>
                    <ul className='list-disc pl-5 opacity-70'>
                      <li className='pb-2'>Developed and maintained client websites, web applications, and digital marketing assets for large-scale pharmaceutical campaigns and conferences</li>
                      <li className='pb-2'>Utilized HTML, CSS, Javascript, and JS frameworks to replicate pixel-perfect design mockups</li>
                      <li className='pb-2'>Took ownership of all agency digital assignments for designated brands and product launches</li>
                      <li className='pb-2'>Ran quality assurance tests and debugging to ensure cross-browser and cross-device functionality</li>
                      <li>Collaborated with Project Managers across multiple brands and geographies to improve digital outreach and workflows</li>
                    </ul>
                  </div>
                </div>
                <div className='col-span-4 sm:col-span-12 grid grid-cols-4 sm:grid-cols-12'>
                  <div className='col-span-2'>
                    <p>2017</p>
                  </div> 
                  <div className='col-span-9 pb-8'>
                    <p className='pb-4 text-lg'>Communication Technology Intern&nbsp;&nbsp;◆&nbsp;&nbsp;The Walt Disney Company</p>
                    <ul className='list-disc pl-5 opacity-70'>
                      <li className='pb-2'>Provided technology support for Walt Disney Parks & Resorts Public Aﬀairs, including web, content management systems, and intranet</li>
                      <li className='pb-2'>Posted content to WDP&R intranet, ensuring sites were up-to-date</li>
                      <li>Created intranet analytics reports to document webpage performance</li>
                    </ul>
                  </div>
                </div>
                <div className='col-span-4 sm:col-span-12 grid grid-cols-4 sm:grid-cols-12'>
                  <div className='col-span-2'>
                    <p>2016</p>
                  </div>
                  <div className='col-span-9'>
                    <p className='pb-4 text-lg'>Web Developer Intern&nbsp;&nbsp;◆&nbsp;&nbsp;Leo Burnett</p>
                    <ul className='list-disc pl-5 opacity-70'>
                      <li className='pb-2'>Developed internal and external client websites using CMS and templating engines</li>
                      <li>Produced wireframes and UI prototypes for internal web projects with an Agile approach</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Contact Section */}
          <section className='bg-black py-40'>
            <div className='max-w-7xl m-auto text-white text-center'>
              <h1 className='ff-josefin-slab text-4xl md:text-5xl lg:text-6xl pb-4'>LET'S CONNECT</h1>
              <p className='ff-nunito-sans text-2xl'>Drop me a line via <a href='mailto:decanchola@gmail.com' className='text-[#BB7AFF] underline'>email</a> or check out my social networks below!</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
