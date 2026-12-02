// utils/seedPortfolio.js
require('dotenv').config();
const mongoose = require('mongoose');
const Settings = require('../models/Settings');
const Experience = require('../models/Experience');
const Project = require('../models/Project');

const settingsData = {
  siteTitle: 'Saud Saeed — Senior Angular & Full-Stack Developer',
  name: 'Saud Saeed',
  shortBio:
    'Senior Frontend & Full-Stack Developer | Angular, React, TypeScript & Node.js',
  socialLinks: [
    { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/iamsaudsaeed' },
    { platform: 'GitHub', url: 'https://github.com/saud-devx' },
  ],
  header: {
    logoUrl: '',
    navItems: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Experience', href: '#experience' },
      { label: 'Skills', href: '#skills' },
      { label: 'Projects', href: '#projects' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  hero: {
    greeting: 'Senior Angular Developer | Full-Stack Developer',
    name: 'Saud Saeed',
    tagline:
      'Senior Frontend & Full-Stack Developer | Angular, React, TypeScript & Node.js',
    location: 'Lahore, Pakistan',
    experienceLabel: '4+ Years Experience',
    roles: ['Lahore, Pakistan', '4+ Years Experience'],
    description:
      'Senior Angular-focused Software Developer with 4+ years of professional experience since 2022. Experienced in building responsive, modular web applications with Angular 19+, TypeScript, and JavaScript, leveraging modern Signal-based reactivity, Standalone Components, Zoneless architecture, and REST APIs. Also delivers full-stack features using Node.js, Express.js, MongoDB, authentication, and Firebase, with additional React experience through freelance client projects. Currently contributing as an offshore resource to a US-based multinational through Programmers Force.',
  },
  about: {
    heading: 'About Me',
    subtitle:
      'Building scalable, user-centric web applications across the US, UAE & Pakistan',
    description:
      'I’m a Senior Frontend & Full-Stack Developer with 4+ years of experience building scalable, user-centric web applications for international teams across the US, UAE, and Pakistan. Beyond writing clean code, I focus on understanding end-to-end product flows, translating complex business requirements into intuitive interfaces, and shipping reliable software in collaborative Agile teams.',
    profileImage: '',
    stats: [
      { value: '4+', label: 'Years Experience' },
      { value: '20+', label: 'Projects Delivered' },
      { value: '3', label: 'Global Markets (US • UAE • PK)' },
    ],
    education: {
      degree: 'Bachelor of Science in Computer Science',
      institution:
        'Khawaja Fareed University of Engineering & Information Technology',
      period: '2018 – 2022',
      cgpa: '3.13 / 4.00',
    },
  },
  experience: {
    heading: 'Professional Experience',
    description: 'Building scalable solutions for global engineering teams',
  },
  skills: [
    {
      id: 'angular-frontend',
      label: 'Angular & Frontend',
      items: [
        'Angular 19+',
        'TypeScript',
        'JavaScript (ES6+)',
        'Signals (signal, computed, linkedSignal, resource)',
        'RxJS',
        'React',
        'HTML5',
        'CSS3',
        'SCSS',
      ],
      skills: [
        { id: 'angular-19', name: 'Angular 19+', percentage: 95 },
        { id: 'typescript', name: 'TypeScript', percentage: 94 },
        { id: 'javascript', name: 'JavaScript (ES6+)', percentage: 93 },
        { id: 'signals', name: 'Signals (signal, computed, linkedSignal, resource)', percentage: 92 },
        { id: 'rxjs', name: 'RxJS', percentage: 90 },
        { id: 'react', name: 'React', percentage: 88 },
        { id: 'html5', name: 'HTML5', percentage: 98 },
        { id: 'css3', name: 'CSS3', percentage: 95 },
        { id: 'scss', name: 'SCSS', percentage: 92 },
      ],
    },
    {
      id: 'angular-architecture',
      label: 'Angular Architecture',
      items: [
        'Standalone Components',
        'OnPush Change Detection',
        'Zoneless Architecture',
        'Deferrable Views (@defer)',
        'Built-in Control Flow (@if, @for)',
        'Functional DI (inject())',
        'Incremental Hydration',
        'Route Guards & Interceptors',
      ],
      skills: [
        { id: 'standalone', name: 'Standalone Components', percentage: 95 },
        { id: 'onpush', name: 'OnPush Change Detection', percentage: 93 },
        { id: 'zoneless', name: 'Zoneless Architecture', percentage: 90 },
        { id: 'defer', name: 'Deferrable Views (@defer)', percentage: 90 },
        { id: 'control-flow', name: 'Built-in Control Flow (@if, @for)', percentage: 95 },
        { id: 'inject', name: 'Functional DI (inject())', percentage: 94 },
        { id: 'hydration', name: 'Incremental Hydration', percentage: 85 },
        { id: 'guards', name: 'Route Guards & Interceptors', percentage: 92 },
      ],
    },
    {
      id: 'ui-styling',
      label: 'UI & Styling',
      items: [
        'Angular Material',
        'Bootstrap',
        'Tailwind CSS',
        'Flexbox',
        'CSS Grid',
        'Responsive Design',
      ],
      skills: [
        { id: 'angular-material', name: 'Angular Material', percentage: 92 },
        { id: 'bootstrap', name: 'Bootstrap', percentage: 90 },
        { id: 'tailwind', name: 'Tailwind CSS', percentage: 94 },
        { id: 'flexbox', name: 'Flexbox', percentage: 96 },
        { id: 'css-grid', name: 'CSS Grid', percentage: 94 },
        { id: 'responsive', name: 'Responsive Design', percentage: 96 },
      ],
    },
    {
      id: 'backend-apis',
      label: 'Backend & APIs',
      items: ['Node.js', 'Express.js', 'RESTful APIs', 'Authentication', 'Firebase'],
      skills: [
        { id: 'nodejs', name: 'Node.js', percentage: 86 },
        { id: 'expressjs', name: 'Express.js', percentage: 85 },
        { id: 'rest-apis', name: 'RESTful APIs', percentage: 94 },
        { id: 'auth', name: 'Authentication', percentage: 90 },
        { id: 'firebase', name: 'Firebase', percentage: 88 },
      ],
    },
    {
      id: 'database-devops',
      label: 'Database & DevOps',
      items: [
        'MongoDB',
        'Git',
        'GitHub',
        'GitLab',
        'Jira',
        'Postman',
        'Swagger',
        'npm',
        'Yarn',
        'Vercel',
        'Netlify',
        'Firebase Hosting',
        'Render',
      ],
      skills: [
        { id: 'mongodb', name: 'MongoDB', percentage: 86 },
        { id: 'git', name: 'Git / GitHub / GitLab', percentage: 94 },
        { id: 'jira', name: 'Jira', percentage: 90 },
        { id: 'postman', name: 'Postman & Swagger', percentage: 92 },
        { id: 'deploy', name: 'Vercel / Netlify / Firebase / Render', percentage: 90 },
      ],
    },
  ],
  contact: {
    email: 'saud.devx@gmail.com',
    location: 'Lahore, Pakistan',
    portfolioUrl: 'https://saud-saeed.vercel.app',
    showForm: true,
    phoneNumbers: ['+92 303 359 0928'],
  },
};

const experiencesData = [
  {
    title: 'Senior Angular Developer',
    company: 'Programmers Force',
    location: 'Lahore, Pakistan',
    startDate: new Date('2026-02-01T00:00:00.000Z'),
    endDate: null,
    current: true,
    periodLabel: 'February 2026 – Present',
    sort: 0,
    description: [
      'Serve as a dedicated offshore Senior Angular Developer for a US-based multinational enterprise through Programmers Force.',
      'Architect and deliver scalable, modular Angular 19+ features using Standalone Components, Signals, and Zoneless-ready reactivity patterns.',
      'Collaborate across distributed Agile engineering teams to integrate RESTful APIs, enforce strict TypeScript standards, and optimize frontend performance.',
      'Contribute across full-stack workflows using Node.js, Express.js, and modern JavaScript/TypeScript tooling.',
    ],
    technologies: [
      'Angular 19+',
      'TypeScript',
      'Signals',
      'Standalone Components',
      'Zoneless Architecture',
      'RESTful APIs',
      'Node.js',
      'Express.js',
    ],
  },
  {
    title: 'Angular Developer',
    company: 'Universal Plus Technologies',
    location: 'Dubai, UAE',
    startDate: new Date('2023-04-01T00:00:00.000Z'),
    endDate: new Date('2025-02-28T00:00:00.000Z'),
    current: false,
    periodLabel: 'April 2023 – February 2025',
    sort: 1,
    description: [
      'Developed modern Angular applications using Standalone Components, TypeScript, and reusable component-based architecture.',
      'Implemented reactive state management and UI workflows utilizing Angular Signals, RxJS, and OnPush change detection.',
      'Built responsive interfaces with Angular Material, Bootstrap, and modern CSS frameworks, integrating RESTful APIs and third-party services.',
      'Contributed to application architecture, debugging, deferrable views, and frontend performance optimizations.',
    ],
    technologies: [
      'Angular',
      'TypeScript',
      'Signals',
      'RxJS',
      'OnPush',
      'Angular Material',
      'Bootstrap',
      'RESTful APIs',
    ],
  },
  {
    title: 'Front-End Developer',
    company: 'Quick Rankers',
    location: 'Lahore, Pakistan',
    startDate: new Date('2022-08-01T00:00:00.000Z'),
    endDate: new Date('2023-03-31T00:00:00.000Z'),
    current: false,
    periodLabel: 'August 2022 – March 2023',
    sort: 2,
    description: [
      'Developed responsive web interfaces and e-commerce experiences for desktop and mobile users.',
      'Collaborated with backend teams to integrate REST APIs and third-party services.',
      'Contributed to website redesigns, dashboard interfaces, accessibility, and frontend performance improvements.',
    ],
    technologies: [
      'HTML5',
      'CSS3',
      'SCSS',
      'JavaScript (ES6+)',
      'Bootstrap',
      'Tailwind CSS',
      'REST APIs',
      'Responsive Design',
    ],
  },
];

const projectsData = [
  {
    title: 'MTC Solar',
    shortDescription:
      'Solar e-commerce platform for hybrid inverters, panels, and lithium storage.',
    description:
      'Solar e-commerce platform for hybrid inverters, panels, and lithium storage.',
    category: 'fullstack',
    liveUrl: 'https://mtcsolars.com/',
    coverImage: { url: '/projects/mtc-solar.jpg', alt: 'MTC Solar storefront' },
    techStack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    features: [],
    pinned: true,
    visible: true,
    order: 0,
  },
  {
    title: 'MTC Solars Inventory System',
    shortDescription:
      'Dedicated administration & inventory portal for managing solar operations and stock.',
    description:
      'Dedicated administration & inventory portal for managing solar operations and stock.',
    category: 'fullstack',
    liveUrl: 'https://admin.mtcsolars.com/login',
    coverImage: {
      url: '/projects/mtc-solar-admin.jpg',
      alt: 'MTC Solars Inventory System login portal',
    },
    techStack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
    features: [],
    pinned: true,
    visible: true,
    order: 1,
  },
  {
    title: 'Axpert Power Inventory Portal',
    shortDescription:
      'Solar-sector management portal for product catalogues, inventory, and transactions.',
    description:
      'Solar-sector management portal for product catalogues, inventory, and transactions.',
    category: 'fullstack',
    liveUrl: 'https://admin.axpertpowers.com/auth',
    coverImage: {
      url: '/projects/axpert-admin.png',
      alt: 'Axpert Power Inventory Management portal',
    },
    techStack: ['React', 'TypeScript', 'Node.js', 'RESTful APIs', 'MongoDB'],
    features: [],
    pinned: true,
    visible: true,
    order: 2,
  },
  {
    title: 'Millat Polymer & Rubber',
    shortDescription:
      'Industrial OEM manufacturing site with structured product categories and enquiry flows.',
    description:
      'Industrial OEM manufacturing site with structured product categories and enquiry flows.',
    category: 'frontend',
    liveUrl: 'https://millatrubber.com/',
    coverImage: {
      url: '/projects/millat-rubber.jpg',
      alt: 'Millat Polymer & Rubber website',
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive Design'],
    features: [],
    pinned: false,
    visible: true,
    order: 3,
  },
  {
    title: 'Lala Mobile Accessories',
    shortDescription:
      'E-commerce storefront built for mobile accessories browsing and product discovery.',
    description:
      'E-commerce storefront built for mobile accessories browsing and product discovery.',
    category: 'frontend',
    liveUrl: 'https://lalamobiles.com/',
    coverImage: {
      url: '/projects/lala-mobiles.jpg',
      alt: 'Lala Mobile Accessories storefront',
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    features: [],
    pinned: false,
    visible: true,
    order: 4,
  },
];

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });

    await Settings.findOneAndUpdate({}, settingsData, {
      upsert: true,
      new: true,
    });
    console.log('Settings synced.');

    await Experience.deleteMany({});
    await Experience.insertMany(experiencesData);
    console.log(`Seeded ${experiencesData.length} experiences.`);

    await Project.deleteMany({});
    await Project.insertMany(projectsData);
    console.log(`Seeded ${projectsData.length} projects.`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Portfolio seed error:', err.message);
    process.exit(1);
  }
};

run();
