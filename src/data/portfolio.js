// ─────────────────────────────────────────────────────────────
//  Edit this file to make the portfolio yours.
//  Every section of the site reads its content from here.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Aaisha Kalwar',
  role: 'Computer Science Student',
  subtitle: 'Hackathon Explorer | Web Developer | Creative Thinker | Future AI Builder',
  email: 'aaishakalwar@gmail.com',
  location: 'Sukkur, Sindh, Pakistan',
  university: 'Sukkur IBA University',
  // Optional real photo, e.g. '/photo.jpg' (put the file in /public). Leave '' to show only the illustrated character.
  photo: '',
  // Leave a link '' to hide that icon everywhere.
  socials: {
    linkedin: 'https://www.linkedin.com/in/aaishakalwar/',
    github: '',
    instagram: '',
  },
}

// The signature shown at the end of the intro animation and in the outro: "Made with Love for … ♡"
export const dedication = {
  for: 'Aaisha Kalwar',
  from: 'Your Bestie',
}

// Contact form delivery.
// Leave endpoint '' → the form opens the visitor's email app (works everywhere, no setup).
// Or paste a form-backend URL to receive messages directly in your inbox, e.g.
//   Formspree:  'https://formspree.io/f/xxxxxxx'   (free account at formspree.io)
//   Web3Forms:  'https://api.web3forms.com/submit' + set accessKey below (web3forms.com)
export const contactForm = {
  endpoint: '',
  accessKey: '',
}

export const navLinks = [
  { id: 'showreel', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Journey' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'creative', label: 'Creative' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  intro:
    "Hi there! I'm Aaisha, a tech enthusiast from Sukkur who loves turning ideas into useful, delightful software. I've interned in the IT departments of Sukkur Beverages (a PepsiCo International franchise), the Sindh Rural Support Organization (SRSO) and icreativez Technologies, and my project at Sukkur Beverages won Best Project in the IT Department.",
  more:
    "You'll usually find me at a hackathon, like Open Hack '26 with team Bug Hunters or the NYLP x AI Hackathon 2026: Building AI Products, or learning something new: web development and gaming & animation at Sukkur IBA University, and ideation & pitching at an EF Hult Prize workshop. I'm always open to internships and collaborations where I can learn, build and grow.",
  interests: [
    { label: 'Programming', icon: 'code' },
    { label: 'Web Development', icon: 'web' },
    { label: 'Gaming & Animation', icon: 'design' },
    { label: 'AI Products', icon: 'brain' },
    { label: 'Hackathons', icon: 'puzzle' },
    { label: 'Innovation & Pitching', icon: 'tech' },
  ],
  stats: [
    { value: 3, suffix: '', label: 'Internships' },
    { value: 2, suffix: '', label: 'Hackathons' },
    { value: 11, suffix: '', label: 'Certificates' },
    { value: 1, suffix: '', label: 'Best Project Award' },
  ],
}

export const skills = [
  { name: 'HTML', level: 95, icon: 'html', color: '#F28CB1' },
  { name: 'CSS', level: 90, icon: 'css', color: '#EFA6C8' },
  { name: 'JavaScript', level: 85, icon: 'js', color: '#E58BB5' },
  { name: 'Python', level: 85, icon: 'python', color: '#F4A3C0' },
  { name: 'C++', level: 75, icon: 'cpp', color: '#E99BBF' },
  { name: 'Java', level: 75, icon: 'java', color: '#F2B0CB' },
  { name: 'React', level: 80, icon: 'react', color: '#EC9DC2' },
  { name: 'UI/UX Design', level: 85, icon: 'figma', color: '#F5B5CF' },
  { name: 'Database Management', level: 70, icon: 'db', color: '#E8A0C0' },
  { name: 'Problem Solving', level: 90, icon: 'brain', color: '#EFA6C8' },
]

// category: 'ai' | 'web' | 'app'  ·  cover: which illustrated cover to draw (see components/Covers.jsx)
// demo: null → opens the built-in live demo · '#section' → scrolls there · 'https://…' → opens your hosted site
export const projects = [
  {
    id: 'ai-chat',
    title: 'Study Buddy — AI Chat Assistant',
    description:
      'An AI study companion that explains CS concepts in simple words, quizzes you before exams and remembers what you are learning. Built on a large language model with a friendly chat UI.',
    tech: ['Python', 'FastAPI', 'LLM API', 'React'],
    category: 'ai',
    featured: true,
    year: '2025',
    demo: null,
    github: 'https://github.com/',
    cover: 'ai-chat',
  },
  {
    id: 'ai-vision',
    title: 'AI Image Classifier',
    description:
      'A convolutional neural network that recognises objects in photos with confidence scores, trained with TensorFlow and served through a simple web app.',
    tech: ['Python', 'TensorFlow', 'CNN', 'Flask'],
    category: 'ai',
    year: '2025',
    demo: null,
    github: 'https://github.com/',
    cover: 'ai-vision',
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    description:
      'This dreamy, fully animated portfolio — React and Framer Motion with an animated character, parallax and scroll-triggered motion.',
    tech: ['React', 'Framer Motion', 'CSS'],
    category: 'web',
    year: '2025',
    demo: '#home',
    github: 'https://github.com/',
    cover: 'portfolio',
  },
  {
    id: 'students',
    title: 'Student Management System',
    description:
      'Add, search and manage student records with grades and attendance in a clean dashboard with quick stats and charts.',
    tech: ['Java', 'MySQL', 'JavaFX'],
    category: 'app',
    year: '2024',
    demo: null,
    github: 'https://github.com/',
    cover: 'students',
  },
  {
    id: 'calculator',
    title: 'Calculator App',
    description:
      'A soft, tactile calculator with keyboard support, chained operations and pastel buttons that feel great to click.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'web',
    year: '2023',
    demo: null,
    github: 'https://github.com/',
    cover: 'calculator',
  },
  {
    id: 'todo',
    title: 'To-Do List',
    description:
      'Stay organised with a cheerful task list — add, complete and delete tasks, with progress tracking and saved state.',
    tech: ['React', 'LocalStorage', 'CSS'],
    category: 'app',
    year: '2024',
    demo: null,
    github: 'https://github.com/',
    cover: 'todo',
  },
]

export const education = [
  {
    year: 'Jun – Jul 2024',
    title: 'Web Development & MS Office',
    place: 'Sukkur IBA University · EDC',
    text: 'Completed two 2-month skills development courses at the Executive Development Center: Web Development and MS Office Specialization.',
    icon: 'book',
  },
  {
    year: '2025',
    title: 'IT Internship at SRSO',
    place: 'Sindh Rural Support Organization, Sukkur',
    text: 'A four-week academic internship in the Information Technology Department, certified as a hardworking, dedicated and proficient intern.',
    icon: 'uni',
  },
  {
    year: 'Jul 2026',
    title: '3-Month Online Internship',
    place: 'icreativez Technologies',
    text: 'Completed a three-month online internship and received a Certificate of Excellence.',
    icon: 'cert',
  },
  {
    year: 'Oct 2026',
    title: 'Two Hackathons',
    place: "Open Hack '26 · NYLP x AI Hackathon",
    text: "A 24-hour hybrid hackathon at MUET SZAB Khairpur with team Bug Hunters (13 Oct), then Building AI Products at the NYLP x AI Hackathon 2026 (15–18 Oct).",
    icon: 'trophy',
  },
  {
    year: 'Nov 2026',
    title: 'Mastering Ideation & Pitching',
    place: 'EF Hult Prize',
    text: 'An online cross-border innovation & entrepreneurship workshop, Bangladesh x Pakistan.',
    icon: 'grad',
  },
]

export const courses = [
  'Web Development',
  'MS Office Specialization',
  'Gaming & Animation',
  'Building AI Products',
  'Ideation & Pitching',
  'IT Department Operations',
]

export const certifications = [
  'Certificate of Distinction: Best Project, IT Department · Roshan Kal, Sukkur Beverages',
  'Certificate of Achievement: IT Internship · Sukkur Beverages Pvt Ltd (PepsiCo International franchise)',
  'Experience Certificate: 4-Week IT Internship · SRSO (Aug 2025)',
  'Certificate of Excellence: 3-Month Internship · icreativez (Jul 2026)',
  'Gaming & Animation: IT Industry Readiness Bootcamp · Sukkur IBA University',
  'Web Development: 2-Month Course · Sukkur IBA University EDC (2024)',
  'MS Office Specialization: 2-Month Course · Sukkur IBA University EDC (2024)',
  'NYLP x AI Hackathon 2026: Building AI Products (Oct 2026)',
  "Open Hack '26: 24-Hour Hybrid Hackathon · MUET SZAB Khairpur (Oct 2026)",
  'Mastering Ideation & Pitching · EF Hult Prize Workshop (Nov 2026)',
  'SIBAFEST: Sukkur IBA University Tech Fest (Participation)',
]

// Certificate pictures shown in the "Certificates" gallery. Files live in public/certificates/
// (each has a smaller "<file>-thumb.jpg" for the grid). verify: optional link to an online check.
export const certificates = [
  { file: 'roshan-kal-best-project', title: 'Certificate of Distinction: Best Project', issuer: 'Roshan Kal · Sukkur Beverages Pvt Ltd', date: 'IT Department', tag: 'Award' },
  { file: 'roshan-kal-internship', title: 'Certificate of Achievement: IT Internship', issuer: 'Sukkur Beverages Pvt Ltd (PepsiCo International franchise)', date: 'Internship', tag: 'Internship' },
  { file: 'icreativez-internship', title: 'Certificate of Excellence: 3-Month Internship', issuer: 'icreativez Technologies', date: '21 July 2026', tag: 'Internship' },
  { file: 'srso-experience', title: 'Experience Certificate: 4-Week IT Internship', issuer: 'Sindh Rural Support Organization (SRSO)', date: '1 August 2025', tag: 'Internship' },
  { file: 'nylp-ai-hackathon-2026', title: 'NYLP x AI Hackathon 2026: Building AI Products', issuer: 'National Youth Leadership Programme (NYLP)', date: '15–18 October 2026', tag: 'Hackathon' },
  { file: 'open-hack-26', title: "Open Hack '26: 24-Hour Hybrid Hackathon", issuer: 'Dept. of Software Engineering, MUET SZAB Khairpur', date: '13 October 2026', tag: 'Hackathon' },
  { file: 'hult-prize-ideation-pitching', title: 'Mastering Ideation and Pitching', issuer: 'EF Hult Prize at BMU × MUET SZAB', date: '7 November 2026', tag: 'Workshop' },
  {
    file: 'sukkur-iba-gaming-animation',
    title: 'Gaming & Animation: IT Industry Readiness Bootcamp',
    issuer: 'Sukkur IBA University · NexSkill · Govt. of Sindh IT Dept.',
    date: 'Bootcamp',
    tag: 'Training',
    verify: 'https://verifybootcamp.netlify.app/certificate/801',
  },
  { file: 'sukkur-iba-web-development', title: 'Web Development: 2-Month Course', issuer: 'Sukkur IBA University · EDC', date: 'June 5 – July 26, 2024', tag: 'Course' },
  { file: 'sukkur-iba-ms-office', title: 'MS Office Specialization: 2-Month Course', issuer: 'Sukkur IBA University · EDC', date: 'June 5 – July 26, 2024', tag: 'Course' },
  { file: 'sibafest', title: 'SIBAFEST: Certificate of Participation', issuer: 'Sukkur IBA University Tech Fest', date: 'Participation', tag: 'Event' },
]

export const achievements = [
  {
    title: 'Best Project Award',
    text: 'Certificate of Distinction for the best project presented in the Information Technology Department at Sukkur Beverages (Roshan Kal).',
    tag: 'Award',
    icon: 'trophy',
  },
  {
    title: 'Certificate of Excellence',
    text: 'Successfully completed a three-month online internship at icreativez Technologies.',
    tag: 'Internship',
    icon: 'medal',
  },
  {
    title: 'NYLP x AI Hackathon 2026',
    text: 'Turned ideas into AI-powered solutions at "Building AI Products", 15–18 October 2026.',
    tag: 'Hackathon',
    icon: 'code',
  },
  {
    title: "Open Hack '26",
    text: 'A 24-hour hybrid hackathon at MUET SZAB Khairpur with team Bug Hunters.',
    tag: 'Hackathon',
    icon: 'users',
  },
  {
    title: 'IT Internships',
    text: 'Internships in the IT departments of Sukkur Beverages (a PepsiCo International franchise) and the Sindh Rural Support Organization.',
    tag: 'Experience',
    icon: 'uni',
  },
  {
    title: 'Gaming & Animation Bootcamp',
    text: 'Hands-on training under the IT Industry Readiness Bootcamp Program at Sukkur IBA University.',
    tag: 'Training',
    icon: 'cert',
  },
]

// Content used by the intro animation at the top of the site.
export const showreel = {
  aboutIntro: 'A tech enthusiast from Sukkur who turns ideas into useful, delightful software.',
  about: [
    ['💻', 'IT intern at Sukkur Beverages, SRSO & icreativez'],
    ['🏆', 'Won Best Project in the IT Department'],
    ['🤖', "Hackathons: NYLP x AI 2026 & Open Hack '26"],
    ['🎮', 'Trained in Gaming & Animation and Web Development'],
    ['🚀', 'Learning ideation & pitching with EF Hult Prize'],
  ],
  // ids from `projects` above (3 or 4 look best)
  projects: ['portfolio', 'students', 'calculator', 'todo'],
}
