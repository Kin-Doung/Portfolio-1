// All portfolio data in one file
export const personalInfo = {
  name: "Kin Doung",
  title: "Full Stack Developer",
  phone: "+855 883 996 258",
  email: "kin.doung@student.passerellesnumeriques.org",
  address: "BP 511, Phum Tropeang Chhuk (Borey Sorla) Sangtak, Street 371, Phnom Penh",
  github: "https://github.com/Kin-Doung",
  linkedin: "#",
  profile: "My name is Kin Doung, and I am a student at Passerelles Numériques Cambodia (PNC). During my studies, I have worked on several projects including POS system, Note Taker app, algorithm projects, and software deployment."
}

export const navItems = [
  { id: 'home', label: 'Home', icon: 'fa-home' },
  { id: 'skills', label: 'Skills', icon: 'fa-code' },
  { id: 'education', label: 'Education', icon: 'fa-graduation-cap' },
  { id: 'projects', label: 'Projects', icon: 'fa-briefcase' },
  { id: 'experience', label: 'Experience', icon: 'fa-laptop-code' },
  { id: 'workshops', label: 'Workshops', icon: 'fa-chalkboard-teacher' },
  { id: 'contact', label: 'Contact', icon: 'fa-envelope' }
]

export const technicalSkills = {
  frontend: [
    { name: 'HTML/CSS', level: 95 },
    { name: 'Bootstrap 5', level: 90 },
    { name: 'Tailwind CSS', level: 88 },
    { name: 'JavaScript', level: 85 },
    { name: 'Vue.js', level: 82 },
    { name: 'React.js', level: 80 },
    { name: 'Flutter (Dart)', level: 75 }
  ],
  backend: [
    { name: 'PHP', level: 85 },
    { name: 'Laravel', level: 83 },
    { name: 'Node.js', level: 78 },
    { name: 'Java Spring Boot', level: 72 },
    { name: 'MySQL', level: 85 },
    { name: 'Firebase', level: 80 },
    { name: 'Python', level: 82 }
  ],
  tools: [
    { name: 'Git/GitHub', level: 90 },
    { name: 'Jira', level: 85 },
    { name: 'AWS', level: 50 },
    { name: 'Figma', level: 75 },
    { name: 'Power BI', level: 77 },
    { name: 'Postman', level: 82 },
    { name: 'Linux (Ubuntu)', level: 80 }
  ]
}

export const education = [
  {
    degree: 'Associate Degree in Web Development',
    institution: 'Passerelles Numériques Cambodia',
    period: '2024 - 2025',
    description: 'Specialized in Web Development, Software Engineering, and IT Project Management',
    icon: 'fa-university'
  },
  {
    degree: 'BAC II - Science Program',
    institution: 'Chub Vary High School',
    period: '2020 - 2023',
    description: 'Completed high school with focus on Mathematics and Physics',
    icon: 'fa-school'
  }
]

export const projects = [
  {
    name: 'POS-System - Virtual Company Project',
    date: '25 Feb 2025 - 02 May 2025',
    description: 'Developed a Point of Sale (POS) system to help customers easily sell their products and generate inventory reports.',
    role: 'Git Manager',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap 5', 'PHP', 'MySQL'],
    tools: ['Git', 'GitHub', 'Jira'],
    repo: 'https://github.com/Kin-Doung/POS-SYSTEM-G5',
    icon: 'fa-cash-register'
  },
  {
    name: 'Note-taker App - JavaScript Project',
    date: '12 Jan 2025 - 26 Jan 2025',
    description: 'Web application used to write, store, manage, and organize notes easily with Firebase integration.',
    role: 'Team Lead',
    tech: ['JavaScript', 'HTML', 'CSS', 'Firebase'],
    tools: ['Git', 'GitHub', 'Firebase'],
    repo: 'https://github.com/Kin-Doung/Note-taker-app---G10',
    icon: 'fa-sticky-note'
  },
  {
    name: 'Face Detection - Algorithm Project',
    date: '11 Nov 2024 - 20 Nov 2024',
    description: 'Worked on the check-in and check-out feature to track attendance using face detection algorithms.',
    role: 'Algorithm Developer',
    tech: ['Python', 'OpenCV'],
    tools: ['Git', 'GitHub'],
    repo: 'https://github.com/poleaktheng065/Face_Scan_Team_6',
    icon: 'fa-face-recognition'
  },
  {
    name: 'Clinic Service - Web Design Project',
    date: '17 Oct 2024 - 05 Nov 2024',
    description: 'Created a responsive website for a clinic service with modern UI/UX design.',
    role: 'Frontend Developer',
    tech: ['HTML', 'CSS', 'SASS'],
    tools: ['Git', 'GitHub'],
    repo: 'https://github.com/darinhoy/clinic-service-A6',
    icon: 'fa-hospital'
  }
]

export const additionalExperience = [
  {
    name: 'Hosting WordPress - Software Deployment',
    date: '31 Dec 2024 - 05 Jan 2025',
    description: 'Worked on hosting WordPress on AWS with server configuration and deployment.',
    tech: ['WordPress', 'AWS', 'MobaXterm'],
    icon: 'fa-cloud-upload-alt'
  }
]

export const workshops = [
  {
    title: 'Product Owner Workshop',
    date: 'January 18 & 25, 2025',
    facilitator: 'Felix Leuker (Senior Digital Project Manager)',
    description: 'Learned about the responsibilities, key tasks, and the overall impact of the Product Owner on project success.',
    icon: 'fa-user-tie'
  },
  {
    title: 'UX/UI Design Workshop',
    date: 'February 7 & March 14, 2025',
    facilitator: 'Philip Jame BARDON (UX/UI Designer, Sourcemax Asia Co., Ltd)',
    description: 'Learned how to convert project needs into effective prototypes, mockups, or wireframes to communicate design ideas clearly.',
    icon: 'fa-palette'
  },
  {
    title: 'Data Analytics Workshop',
    date: 'March 19, 2025',
    facilitator: 'Felix Leuker & Solution BI Staff',
    description: 'Learned data preparation and visualization using Python and Power BI, transforming raw data into insights.',
    icon: 'fa-chart-bar'
  },
  {
    title: 'Project Management Workshop',
    date: 'February 8, 2025',
    facilitator: 'Felix Leuker (Senior Digital Project Manager)',
    description: 'Understand roles like Product Owner, Scrum Master, and Development Team; explore collaboration using Jira, Git, GitHub, user stories, and agile workflows.',
    icon: 'fa-project-diagram'
  }
]

export const softSkills = [
  { name: 'Teamwork', level: 90 },
  { name: 'Communication', level: 85 },
  { name: 'Task Management', level: 88 },
  { name: 'Time Management', level: 87 },
  { name: 'Problem Solving', level: 89 },
  { name: 'Researching', level: 86 },
  { name: 'Project Management', level: 82 },
  { name: 'Adaptability', level: 88 }
]

export const references = [
  {
    name: 'Mr. Sokhom Hean',
    position: 'PNC English & Professional Life Coordinator',
    phone: '+855 12 298 253',
    email: 'sokhom.hean@passerellesnumeriques.org',
    icon: 'fa-user-graduate'
  },
  {
    name: 'Mr. Rady Y',
    position: 'PNC IT Coordinator',
    phone: '+855 12 251 803',
    email: 'rady.y@passerellesnumeriques.org',
    icon: 'fa-laptop-code'
  }
]

export const developmentTools = [
  'Git', 'GitHub', 'Jira', 'Figma', 'AI Tools', 'Netlify', 'Vercel', 'AWS', 
  'Linux (Ubuntu)', 'Postman', 'MS Office', 'MobaXterm'
]

export const languages = [
  { name: 'English', level: 'Pre-Intermediate' },
  { name: 'Khmer', level: 'Native' }
]

export const interests = [
  'Volunteering', 'Researching', 'Coding', 'AI Tools', 'Technology Trends', 
  'Web Development', 'Mobile Development'
]

export const visitedCompanies = [
  'Cambodia Public Bank', 'Sourceamax Asia', 'PLANEC', 'NTC', 'Manulife Global'
]
