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
      'Drove front-end implementation of a marketing site homepage redesign, collaborating with cross-functional teams to achieve 81% trial and 20% demo conversion rates',
      'Developed reusable template engine to support a large-scale suite of integration pages, enabling scalable page creation and accelerating rollout.',
      'Championed the rebuild of the marketing site navigation system, unifying multiple navigation variants while introducing TypeScript, automated testing, and performance optimizations',
      'Led web performance initiatives by establishing best practices and guiding the team toward more efficient development workflows',
      'Paired with fellow web engineers to identify and fix production bugs by participating in the team’s on-call support rotation',
    ],
  },
  {
    dates: '2017 - 2022',
    title: 'Senior Interactive Developer',
    company: 'TBWA\\WorldHealth',
    bullets: [
      'Developed and maintained client websites, web applications, and digital marketing assets for large-scale pharmaceutical campaigns and conferences',
      'Utilized HTML, CSS, Javascript, and JS frameworks to replicate pixel-perfect design mockups',
      'Took ownership of all agency digital assignments for designated brands and product launches',
      'Ran quality assurance tests and debugging to ensure cross-browser and cross-device functionality',
      'Collaborated with Project Managers across multiple brands and geographies to improve digital outreach and workflows',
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
