// ─────────────────────────────────────────────────────────────
//  Edit this file to make the portfolio yours.
//  Every section of the site reads its content from here.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Aaisha Kalwar',
  role: 'Computer Science Student',
  subtitle: 'Web developer | Hackathon regular | Learning to build with AI',
  email: 'aaishakalwar@gmail.com',
  location: 'Sukkur, Sindh, Pakistan',
  university: 'Begum Nusrat Bhutto Women University Sukkur',
  graduation: 'April 2027',
  languages: 'Urdu (native) · Sindhi · English',
  // CV file in /public, opened by the "View CV" buttons
  cv: `${import.meta.env.BASE_URL}Aaisha_Kalwar_CV.pdf`,
  // Profile photo in /public. Leave '' to show only the illustrated character.
  photo: `${import.meta.env.BASE_URL}photo.jpg`,
  // Leave a link '' to hide that icon everywhere.
  socials: {
    linkedin: 'https://www.linkedin.com/in/aaishakalwar/',
    github: '',
    instagram: 'https://www.instagram.com/aaisha.rehman_/',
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
    "Hi, I'm Aaisha! I'm studying for my BS in Computer Science at Begum Nusrat Bhutto Women University Sukkur (graduating April 2027), and I love the moment an idea turns into something people can actually use. I've interned in the MIS department at Sukkur Beverages (a PepsiCo International franchise), where I came first in the interdepartmental interns' competition, and in IT at SRSO and icreativez.",
  more:
    "Whenever I can, I join a hackathon. This year that meant 24 hours with my team Bug Hunters at Open Hack '26, then four days building AI products at the NYLP x AI Hackathon. I've also trained in Python, web development, MS Office and gaming & animation at Sukkur IBA University, and learned how to pitch an idea at an EF Hult Prize workshop. If you have an internship or a project where I can learn and help, I'd love to hear about it.",
  interests: [
    { label: 'Programming', icon: 'code' },
    { label: 'Web Experimenting', icon: 'web' },
    { label: 'Graphic Designing', icon: 'design' },
    { label: 'Open Source', icon: 'github' },
    { label: 'Hackathons', icon: 'puzzle' },
    { label: 'AI Products', icon: 'brain' },
  ],
  stats: [
    { value: 3, suffix: '', label: 'Internships' },
    { value: 2, suffix: '', label: 'Hackathons' },
    { value: 11, suffix: '', label: 'Certificates' },
    { value: 1, suffix: '', label: 'Best Project Award' },
  ],
}

// Skills from the CV. level = how comfortable I am (0–100); adjust freely.
export const skills = [
  { name: 'HTML', level: 90, icon: 'html', color: '#2F7562' },
  { name: 'CSS', level: 85, icon: 'css', color: '#2A6B84' },
  { name: 'JavaScript', level: 75, icon: 'js', color: '#3B7F4E' },
  { name: 'Python', level: 75, icon: 'python', color: '#1F6F5C' },
  { name: 'Java', level: 70, icon: 'java', color: '#4F6F2F' },
  { name: 'C Language', level: 70, icon: 'c', color: '#2C5F7A' },
  { name: 'MS Word', level: 90, icon: 'word', color: '#2A5E8A' },
  { name: 'MS Excel', level: 85, icon: 'excel', color: '#2E7D4F' },
  { name: 'MS PowerPoint', level: 90, icon: 'powerpoint', color: '#8A4B2B' },
  { name: 'Problem Solving', level: 80, icon: 'brain', color: '#3A7363' },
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

// reel: false keeps an entry out of the short timeline in the intro animation.
export const education = [
  {
    year: '2018 – 2019',
    title: 'SSC (Matriculation)',
    place: 'The Educators, Ghotki Campus',
    text: 'Where it all started, and where I first got curious about computers.',
    icon: 'school',
    reel: false,
  },
  {
    year: '2020 – 2021',
    title: 'HSSC (Intermediate)',
    place: 'The Career College, Ghotki Campus',
    text: 'Two years that made me sure I wanted to study computer science.',
    icon: 'book',
    reel: false,
  },
  {
    year: 'May 2023 – Apr 2027',
    title: 'BS Computer Science',
    place: 'Begum Nusrat Bhutto Women University Sukkur',
    text: 'My degree, graduating in April 2027. Programming, web development, databases and everything in between.',
    icon: 'grad',
  },
  {
    year: 'Jun – Jul 2024',
    title: 'Web Development & MS Office',
    place: 'Sukkur IBA University · EDC',
    text: 'Two months of Web Development and MS Office Specialization at the Executive Development Center, side by side.',
    icon: 'book',
    reel: false,
  },
  {
    year: 'Jul – Sep 2025',
    title: 'MIS Internship',
    place: 'Sukkur Beverages (PepsiCo International franchise)',
    text: "Data quality checks, system tracking and enterprise software in the MIS department. I took first position in the interdepartmental interns' competition.",
    icon: 'uni',
  },
  {
    year: '2025',
    title: 'IT Internship at SRSO',
    place: 'Sindh Rural Support Organization, Sukkur',
    text: 'Four weeks in the IT department. They described me as hardworking, dedicated and proficient, which meant a lot.',
    icon: 'uni',
    reel: false,
  },
  {
    year: 'Jul 2026',
    title: '3-Month Online Internship',
    place: 'icreativez Technologies',
    text: 'Three months of remote work that ended with a Certificate of Excellence.',
    icon: 'cert',
  },
  {
    year: 'Oct 2026',
    title: 'Two Hackathons',
    place: "Open Hack '26 · NYLP x AI Hackathon",
    text: "First 24 hours at MUET SZAB Khairpur with my team Bug Hunters (13 Oct), then four days building AI products at the NYLP x AI Hackathon (15–18 Oct).",
    icon: 'trophy',
  },
  {
    year: 'Nov 2026',
    title: 'Mastering Ideation & Pitching',
    place: 'EF Hult Prize',
    text: 'An online workshop with students from Bangladesh and Pakistan on finding good ideas and pitching them.',
    icon: 'grad',
    reel: false,
  },
]

export const courses = [
  'Python Development',
  'Web Development',
  'MS Office Specialization',
  'Gaming & Animation',
  'Building AI Products',
  'Ideation & Pitching',
]

export const certifications = [
  "Certificate of Distinction: First Position, Interns' Competition · Sukkur Beverages",
  'Certificate of Achievement: MIS Internship · Sukkur Beverages Pvt Ltd (PepsiCo International franchise, Jul – Sep 2025)',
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
  { file: 'roshan-kal-best-project', title: 'Certificate of Distinction: Best Project', issuer: 'Roshan Kal · Sukkur Beverages Pvt Ltd', date: "1st position, interns' competition", tag: 'Award' },
  { file: 'roshan-kal-internship', title: 'Certificate of Achievement: MIS Internship', issuer: 'Sukkur Beverages Pvt Ltd (PepsiCo International franchise)', date: 'Jul – Sep 2025', tag: 'Internship' },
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
    text: "I took first position in the interdepartmental interns' competition at Sukkur Beverages, with my project named the best in the IT Department.",
    tag: 'Award',
    icon: 'trophy',
  },
  {
    title: 'Certificate of Excellence',
    text: 'Awarded for finishing my three-month online internship at icreativez Technologies.',
    tag: 'Internship',
    icon: 'medal',
  },
  {
    title: 'NYLP x AI Hackathon 2026',
    text: 'Four days of turning ideas into AI-powered products, 15–18 October 2026.',
    tag: 'Hackathon',
    icon: 'code',
  },
  {
    title: "Open Hack '26",
    text: '24 hours of building with my team, Bug Hunters, at MUET SZAB Khairpur.',
    tag: 'Hackathon',
    icon: 'users',
  },
  {
    title: 'IT Internships',
    text: 'Hands-on time in the MIS department at Sukkur Beverages (a PepsiCo International franchise) and the IT department at SRSO.',
    tag: 'Experience',
    icon: 'uni',
  },
  {
    title: 'Gaming & Animation Bootcamp',
    text: 'Learned the basics of making games and animation through the IT Industry Readiness Bootcamp at Sukkur IBA University.',
    tag: 'Training',
    icon: 'cert',
  },
]

// Content used by the intro animation at the top of the site.
export const showreel = {
  aboutIntro: 'A BS Computer Science student at Begum Nusrat Bhutto Women University Sukkur, graduating April 2027.',
  about: [
    ['💻', 'Interned at Sukkur Beverages (MIS), SRSO and icreativez'],
    ['🏆', "First position in the interns' competition"],
    ['🤖', "Joined NYLP x AI 2026 and Open Hack '26"],
    ['🎮', 'Learned gaming & animation and web development'],
    ['🚀', 'Practising how to pitch ideas with EF Hult Prize'],
  ],
  // ids from `projects` above (3 or 4 look best)
  projects: ['portfolio', 'students', 'calculator', 'todo'],
}
