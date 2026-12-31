export type Job = {
  dates: string,
  title: string,
  company: string,
  bullets: string[],
};

export const jobs: Job[] = [
  {
    dates: '2022 - Present',
    title: 'Core Web Engineer',
    company: 'Sprout Social',
    bullets: [
      'Championed a marketing site navigation rebuild that consolidated multiple variants into a shared architecture, expanded TypeScript adoption, and established automated testing with Jest',
      'Built a reusable Next.js template engine that streamlined development workflows and supported scalable creation of integration pages',
      'Led front-end implementation of a marketing site homepage redesign, delivering conversion-focused experiences in collaboration with cross-functional teams',
      'Drove web performance initiatives that improved Core Web Vitals, Lighthouse scores, and overall site speed',
      'Co-developed the Contentful foundation as the marketing site transitioned from WordPress/Twig/AMP to Next.js. Built content models, reusable templates, and components that gave marketing greater independence in publishing and managing content',
      "Contributed reusable components to a shared UI kit, partnering with designers and reviewing teammates' code to promote consistent UI patterns and stronger design-to-development handoffs"
    ],
  },
  {
    dates: '2017 - 2022',
    title: 'Senior Interactive Developer',
    company: 'TBWA\\WorldHealth',
    bullets: [
      'Owned all email and banner ad development across 5+ pharmaceutical brands as the agency’s primary developer for those channels',
      'Built and tested responsive HTML emails in Litmus for consistent rendering across Outlook, Gmail, Apple Mail and mobile clients',
      'Developed animated HTML5 banner ads with scrolling safety information in multiple standard sizes and within strict file-size limits',
      'Delivered and maintained client websites and web applications for pharmaceutical campaigns and medical conferences',
      'Partnered with project managers and creative teams across brands and regions to scope work and improve development workflows',
    ],
  },
  {
    dates: '2017',
    title: 'Communication Technology Intern',
    company: 'The Walt Disney Company',
    bullets: [
      'Provided technology support for Walt Disney Parks & Resorts Public Aﬀairs, including web, content management systems, and intranet',
      'Posted content to WDP&R intranet, ensuring sites were up-to-date',
      'Created intranet analytics reports to document webpage performance',
    ],
  },
  {
    dates: '2016',
    title: 'Web Developer Intern',
    company: 'Leo Burnett',
    bullets: [
      'Developed internal and external client websites using CMS and templating engines',
      'Produced wireframes and UI prototypes for internal web projects with an Agile approach',
    ],
  },
];
