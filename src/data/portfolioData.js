// Centralized portfolio configuration & editable content.
// Replace any marked [Placeholder] fields with your personal details, URLs, and achievements.

export const personalInfo = {
  name: 'Soham Jagdale',
  firstName: 'Soham',
  monogram: '</>',
  roleSubtitle: 'Aspiring Software Developer | Computer Science Student',
  tagline: 'Dream. Code. Build.',
  intro:
    'I love building creative digital experiences, solving problems, and turning ideas into reality through code.',
  animatedRoles: [
    'Software Developer',
    'Java Developer',
    'Web Developer',
    'Problem Solver',
  ],
  locationPlaceholder: '[Placeholder: City, Country]',
  availabilityLabel: 'Open to Internships & Collaborations',
  // Set resumePdfUrl to '/resume.pdf' once you place your PDF inside public/resume.pdf
  resumePdfUrl: '',
  // Optional form backend (e.g. Formspree endpoint 'https://formspree.io/f/your_id').
  // Leave empty until configured — the contact form honestly reports configuration state without faking delivery.
  contactFormEndpoint: '',
};

export const socialLinks = [
  {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com',
    handleLabel: '[Placeholder: github.com/your-username]',
    isPlaceholder: true,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com',
    handleLabel: '[Placeholder: linkedin.com/in/your-profile]',
    isPlaceholder: true,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com',
    handleLabel: '[Placeholder: @your_instagram]',
    isPlaceholder: true,
  },
];

export const contactDetails = {
  emailPlaceholder: 'your.email@example.com',
  isEmailPlaceholder: true,
  linkedinUrl: 'https://www.linkedin.com',
  linkedinLabel: '[Placeholder: linkedin.com/in/your-profile]',
  githubUrl: 'https://github.com',
  githubLabel: '[Placeholder: github.com/your-username]',
};

export const aboutContent = {
  headline: 'Crafting clean software with curiosity, logic, and design sensibility.',
  paragraphs: [
    'I am a Computer Science student deeply passionate about programming, software engineering, and modern web development. Whether architecting object-oriented systems in Java or sculpting fluid user interfaces in React, I enjoy breaking down complex problems into clean, maintainable code.',
    'Beyond coursework, I actively explore new frameworks, sharpen my problem-solving fundamentals, and experiment with interactive UI engineering—constantly striving to turn ideas into dependable digital products.',
  ],
  focusAreas: [
    'Object-Oriented Architecture & Java',
    'Interactive Frontend & UI Engineering',
    'Data Structures & Problem Solving',
    'Continuous Learning & Rapid Prototyping',
  ],
  // Update these metrics to reflect your exact numbers
  stats: [
    {
      label: 'Projects Completed',
      value: 4,
      suffix: '+',
      note: 'Editable metric',
    },
    {
      label: 'Technologies Learned',
      value: 10,
      suffix: '+',
      note: 'Languages, web & tools',
    },
    {
      label: 'Years of Learning',
      value: 2,
      suffix: '+',
      note: 'Editable metric',
    },
  ],
};

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    accent: 'violet',
    description: 'Core languages used for OOP systems, algorithmic problem solving, and scripting.',
    skills: [
      {
        name: 'Java',
        focus: 'OOP, Collections & Exception Handling',
        level: 88,
        tag: 'Primary',
      },
      {
        name: 'Python',
        focus: 'Scripting, Logic & Problem Solving',
        level: 80,
        tag: 'Versatile',
      },
      {
        name: 'C',
        focus: 'Memory Fundamentals & Procedural Logic',
        level: 76,
        tag: 'Core CS',
      },
      {
        name: 'JavaScript',
        focus: 'ES6+, Async Logic & DOM Engineering',
        level: 85,
        tag: 'Web Core',
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    accent: 'cyan',
    description: 'Modern web technologies for building responsive, accessible, animated interfaces.',
    skills: [
      {
        name: 'HTML',
        focus: 'Semantic Markup & Accessibility',
        level: 92,
        tag: 'Semantic',
      },
      {
        name: 'CSS',
        focus: 'Responsive Grids, Glassmorphism & Motion',
        level: 88,
        tag: 'UI Craft',
      },
      {
        name: 'JavaScript',
        focus: 'Interactive State & Client Architecture',
        level: 85,
        tag: 'Interactive',
      },
      {
        name: 'React',
        focus: 'Hooks, Component Systems & Framer Motion',
        level: 84,
        tag: 'Framework',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    accent: 'indigo',
    description: 'Daily workflow tools for version control, debugging, and software craftsmanship.',
    skills: [
      {
        name: 'Git',
        focus: 'Branching, Commits & Version History',
        level: 84,
        tag: 'VCS',
      },
      {
        name: 'GitHub',
        focus: 'Repositories, Collaboration & Pages',
        level: 86,
        tag: 'Workflow',
      },
      {
        name: 'VS Code',
        focus: 'Web & Frontend Development Environment',
        level: 90,
        tag: 'Editor',
      },
      {
        name: 'IntelliJ IDEA',
        focus: 'Java Architecture, Refactoring & Debugging',
        level: 86,
        tag: 'Java IDE',
      },
    ],
  },
];

export const projectsData = [
  {
    id: 'online-examination-system',
    title: 'Online Examination System',
    category: 'Java / OOP Architecture',
    featured: true,
    isPlaceholder: false,
    shortDescription:
      'A structured Java-based examination platform engineered around Object-Oriented Programming principles—featuring modular question banks, role polymorphism, and resilient exception handling.',
    highlights: [
      'Designed class hierarchies using inheritance and polymorphism for students, administrators, and question types.',
      'Implemented custom exception handling for invalid inputs, session timeouts, and boundary validation.',
      'Built automated score evaluation and clean console/application flow with modular Java packages.',
    ],
    technologies: ['Java', 'OOP', 'Inheritance', 'Polymorphism', 'Exception Handling'],
    githubUrl: 'https://github.com',
    liveDemoUrl: '',
    isLinksPlaceholder: true,
    previewType: 'java-exam',
  },
  {
    id: 'personal-portfolio-website',
    title: 'Personal Portfolio Website',
    category: 'React / Interactive UI',
    featured: true,
    isPlaceholder: false,
    shortDescription:
      'A futuristic dark-themed personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion—featuring an interactive 3D canvas backdrop, smooth reveals, and responsive glassmorphism.',
    highlights: [
      'Custom 3D interactive wireframe & particle background rendered smoothly on HTML5 Canvas.',
      'Accessible, responsive component architecture with Framer Motion spring transitions.',
      'SEO-ready metadata, semantic HTML landmarks, and validated contact workflow.',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lucide Icons'],
    githubUrl: 'https://github.com',
    liveDemoUrl: '#hero',
    isLinksPlaceholder: true,
    previewType: 'portfolio-ui',
  },
  {
    id: 'custom-project-slot-1',
    title: '[Project Placeholder #1 — Full-Stack / Web App]',
    category: 'Customizable Slot',
    featured: false,
    isPlaceholder: true,
    shortDescription:
      'Reserved showcase card for your next software or web application. Edit src/data/portfolioData.js to add your project title, summary, screenshots, and live repository links.',
    highlights: [
      'Replace this bullet list with key engineering decisions and measurable outcomes.',
      'Add your live deployment URL (Vercel / Netlify / GitHub Pages) and GitHub repo link.',
    ],
    technologies: ['[Tech 1]', '[Tech 2]', '[Tech 3]', '[Tech 4]'],
    githubUrl: 'https://github.com',
    liveDemoUrl: '',
    isLinksPlaceholder: true,
    previewType: 'placeholder-code',
  },
  {
    id: 'custom-project-slot-2',
    title: '[Project Placeholder #2 — Java / Python Utility]',
    category: 'Customizable Slot',
    featured: false,
    isPlaceholder: true,
    shortDescription:
      'Reserved card for a Java desktop tool, DSA visualizer, or Python automation build. Easily customizable with your own repository and live preview.',
    highlights: [
      'Highlight core algorithms, architecture patterns, or database design used.',
      'Swap in a custom preview image or interactive demo link anytime.',
    ],
    technologies: ['[Java / Python]', '[SQL / API]', '[Git]'],
    githubUrl: 'https://github.com',
    liveDemoUrl: '',
    isLinksPlaceholder: true,
    previewType: 'placeholder-terminal',
  },
];

export const educationData = [
  {
    id: 'edu-college',
    isPlaceholder: true,
    institution: '[Placeholder: Your College / University Name]',
    degree: '[Placeholder: B.Tech / B.E. / B.Sc. in Computer Science]',
    academicYear: '[Placeholder: 20XX – 20XX (Expected)]',
    location: '[Placeholder: City, State]',
    grade: '[Placeholder: CGPA / Percentage]',
    description:
      'Replace this entry in portfolioData.js with your current undergraduate Computer Science program details and academic highlights.',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (Java)',
      'Database Management Systems',
      'Operating Systems',
      'Web Development',
      'Computer Networks',
    ],
  },
  {
    id: 'edu-hsc',
    isPlaceholder: true,
    institution: '[Placeholder: Junior College / High School Name]',
    degree: '[Placeholder: Higher Secondary Certificate (12th Grade — Science)]',
    academicYear: '[Placeholder: 20XX – 20XX]',
    location: '[Placeholder: City, State]',
    grade: '[Placeholder: Percentage / Score]',
    description:
      'Editable placeholder for your pre-university or high school academic foundation.',
    coursework: ['Mathematics', 'Physics', 'Computer Science / IT'],
  },
];

export const experienceCategories = [
  'All',
  'Internships',
  'Certifications',
  'Hackathons',
  'Achievements',
  'Workshops',
];

export const experienceItems = [
  {
    id: 'exp-internship',
    category: 'Internships',
    isPlaceholder: true,
    title: '[Placeholder: Software / Web Development Intern]',
    organization: '[Placeholder: Company or Organization Name]',
    period: '[Placeholder: Month 20XX – Month 20XX]',
    summary:
      'Add internship responsibilities, tech stack used, features shipped, or collaboration highlights here. If you are seeking your first internship, you can also showcase open-source contributions or campus tech roles.',
    tags: ['[Tech Stack]', 'Editable Entry'],
  },
  {
    id: 'exp-certification',
    category: 'Certifications',
    isPlaceholder: true,
    title: '[Placeholder: Java / Web Development Certification]',
    organization: '[Placeholder: Issuing Platform or Institution]',
    period: '[Placeholder: Issued Month 20XX]',
    summary:
      'Insert verified course or certification details along with credential ID or verification URL.',
    tags: ['Certification', 'Editable Entry'],
  },
  {
    id: 'exp-hackathon',
    category: 'Hackathons',
    isPlaceholder: true,
    title: '[Placeholder: Hackathon Name & Project Built]',
    organization: '[Placeholder: Organizer / University / Platform]',
    period: '[Placeholder: Month 20XX]',
    summary:
      'Describe the problem statement you tackled, your role on the team, and the prototype built under time constraints.',
    tags: ['Hackathon', 'Teamwork'],
  },
  {
    id: 'exp-achievement',
    category: 'Achievements',
    isPlaceholder: true,
    title: '[Placeholder: Coding Milestone / Academic Honor]',
    organization: '[Placeholder: Platform / Competition / College]',
    period: '[Placeholder: Year]',
    summary:
      'Highlight competitive programming milestones, merit scholarships, coding contest ranks, or dean list honors.',
    tags: ['Achievement', 'Editable Entry'],
  },
  {
    id: 'exp-workshop',
    category: 'Workshops',
    isPlaceholder: true,
    title: '[Placeholder: Technical Workshop / Bootcamp]',
    organization: '[Placeholder: Host Community / Tech Club]',
    period: '[Placeholder: Month 20XX]',
    summary:
      'Document hands-on workshops attended or conducted—such as Git & GitHub sessions, React bootcamps, or cloud fundamentals.',
    tags: ['Workshop', 'Hands-on'],
  },
];
