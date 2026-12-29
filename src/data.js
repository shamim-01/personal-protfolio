// ✏️ Edit all your content here. The components just render this data.

export const profile = {
  name: 'Shamim Alam',
  roles: ['a software engineer', 'a UI engineer', 'a MERN developer', 'a data analyst'],
  intro:
    'I build responsive, component-based interfaces with React and Tailwind CSS for enterprise finance workflows including Loan Management System and Trade Finance. I also develop MERN applications and use SQL, Python and Power BI for practical data solutions. I’m currently growing with Next.js and TypeScript.',
  now: 'Associate UI Engineer at ERA-InfoTech, working on Loan Management System and Trade Finance solutions.',
  cv: '/shamim_Alam.pdf', // put the PDF in /public
  photo: '/images/hero-profile.png', // attached hero portrait
  email: 'shamimalam4949@gmail.com',
  github: 'https://github.com/shamim-01',
  linkedin: 'https://www.linkedin.com/in/shamimalam786/',
}

export const nav = [
  ['now', 'Now'], ['about', 'About'], ['journey', 'Journey'], ['building', 'Building'], ['skills', 'Skills'],
  ['process', 'Process'], ['work', 'Work'], ['education', 'Education'], ['projects', 'Projects'],
]

export const building = [
  ['Loan Management System', 'ERA-InfoTech · enterprise finance workflows'],
  ['Trade Finance', 'ERA-InfoTech · financial operations & compliance'],
  ['Modern Frontend Growth', 'Next.js · TypeScript · component architecture'],
]

export const processSteps = [
  { step: '01', title: 'Discover', text: 'Understand the user, the problem, constraints and success criteria before choosing tools.' },
  { step: '02', title: 'Design', text: 'Shape the information hierarchy, flows and interface so the solution feels obvious.' },
  { step: '03', title: 'Build', text: 'Develop reusable components, reliable APIs and accessible interactions in short iterations.' },
  { step: '04', title: 'Validate', text: 'Test responsive behavior, edge cases, data accuracy and performance with real usage.' },
  { step: '05', title: 'Improve', text: 'Review, refine and document the implementation so it remains easy to maintain.' },
]

export const availability = [
  { title: 'Frontend roles', text: 'React, Next.js, TypeScript and Tailwind interfaces.', status: 'Open' },
  { title: 'Enterprise finance', text: 'Loan management, trade finance and banking workflow interfaces.', status: 'Available' },
  { title: 'Data projects', text: 'SQL analysis, dashboards and reporting workflows.', status: 'Available' },
]

export const collaboration = [
  { title: 'Clear communication', text: 'Share context early, explain trade-offs and keep progress visible.' },
  { title: 'Quality with purpose', text: 'Balance thoughtful details, maintainability and practical delivery timelines.' },
  { title: 'Continuous learning', text: 'Ask good questions, welcome feedback and improve the solution after shipping.' },
]

export const ticker = [
  'Associate UI Engineer @ ERA-InfoTech', 'MERN developer', 'Data analyst',
  'Loan Management', 'Trade Finance', 'SQL + Python', 'Dhaka, Bangladesh', 'Open to collaboration',
]

export const stack = [
  ['Frontend', 'React, Next.js, TypeScript, Tailwind'], ['Backend', 'Node, Express'],
  ['Data', 'Python, SQL, Power BI'], ['Store', 'MongoDB, PostgreSQL'],
]

export const stats = [
  { n: 5, suffix: '+', label: 'Projects built' },
  { n: 4, suffix: '', label: 'Certifications' },
  { n: 1000, suffix: '+', label: 'Records analyzed' },
  { n: 2, suffix: '', label: 'Domains — build & analyze' },
]

export const about = {
  title: 'I build thoughtful interfaces and make data useful.',
  paragraphs: [
    "I'm a Computer Science graduate and Associate UI Engineer at ERA-InfoTech. I work on Loan Management System and Trade Finance solutions, turning complex financial workflows into clear, reliable and usable interfaces.",
    "I'm currently learning Next.js and TypeScript to strengthen how I build modern web applications. Alongside development, I use SQL, Python and Power BI to explore datasets, find useful patterns and present insights clearly.",
    'I like working across the whole problem — understanding what people need, shaping a useful experience, and paying attention to the data and details behind it.',
  ],
  points: [
    { title: 'UI engineering', text: 'Responsive, thoughtful interfaces with React and Tailwind CSS, while learning Next.js.' },
    { title: 'Full-stack development', text: 'Hands-on experience with Node.js, Express and MongoDB.' },
    { title: 'Currently learning', text: 'Growing my frontend toolkit with Next.js and TypeScript through active learning and projects.' },
    { title: 'Data analysis', text: 'SQL, Python and Power BI for exploring data and communicating insights.' },
  ],
}

export const journey = [
  { when: '2021', title: 'Started Computer Science', text: 'Began my B.Sc. at AUST and built a foundation in programming, data structures and problem solving.' },
  { when: 'Frontend', title: 'Growing as a UI engineer', text: 'Learned HTML, CSS, JavaScript and React, then built responsive interfaces with Tailwind CSS.' },
  { when: 'Full stack', title: 'Building with the MERN stack', text: 'Expanded into Node.js, Express and MongoDB, creating full-stack apps with APIs and authentication.' },
  { when: 'Data', title: 'Exploring data analytics', text: 'Developed skills in SQL, Python and Power BI to investigate datasets and communicate useful insights.' },
  { when: '2026 · Now', title: 'Enterprise finance engineering', text: 'Working on Loan Management System and Trade Finance at ERA-InfoTech while growing with Next.js and TypeScript.', now: true },
]
export const learnHow = [
  ['Build, then read', 'I pick a project first and learn the docs as I need them. Every concept sticks because I used it.'],
  ['Break it and fix it', 'Bugs teach more than tutorials. I keep notes on what broke and why.'],
  ['Keep it on GitHub', 'Every project goes to GitHub, so my progress is visible and I can look back at how I improved.'],
]
export const learningNext = ['Next.js', 'TypeScript', 'Deploying full-stack apps', 'Python (pandas)', 'Testing']

export const skills = [
  ['Frontend', ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'Framer Motion', 'Next.js (learning)', 'TypeScript (learning)']],
  ['Backend', ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT']],
  ['Data', ['SQL', 'PostgreSQL', 'Power BI', 'Excel', 'Python']],
  ['Tools', ['Git', 'GitHub', 'VS Code', 'Postman', 'MongoDB Compass']],
]
// ✏️ Add `link: 'https://...'` to show a "Verify ↗" link
export const certs = [
  { level: 'Advanced', title: 'SQL' },
  { level: 'Certificate', title: 'Frontend Developer (React)' },
  { level: 'Intermediate', title: 'JavaScript' },
  { level: 'Intermediate', title: 'REST API' },
]

export const work = [
  {
    date: 'Oct 2026 — Present', sub: 'Full-time', current: true,
    title: 'Associate UI Engineer', org: 'ERA-InfoTech Limited · Dhaka, Bangladesh',
    bullets: [
      'Building and maintaining enterprise finance interfaces for Loan Management System and Trade Finance workflows.',
      'Translating complex banking and financial processes into responsive, accessible and component-based UI.',
      'Building responsive, component-based interfaces with React.js, Tailwind CSS, Next.js, and TypeScript.',
      'Turning design files into clean, accessible, pixel-accurate UI.',
      'Connecting frontend views to backend data through REST APIs.',
      'Exploring modern frontend patterns to improve component architecture and maintainability.',
    ],
  },
]
export const education = [
  { date: '2021 — 2025', title: 'B.Sc. in Computer Science & Engineering', org: 'Ahsanullah University of Science and Technology (AUST) — CGPA 3.32/4.00' },
  { date: '2017 — 2019', title: 'H.S.C. (Higher Secondary Certificate)', org: 'Shyamnagar Govt. Mohsin Degree College — GPA 5.00' },
  { date: '2015 — 2017', title: 'S.S.C. (Secondary School Certificate)', org: 'Nakipur H.C Pilot Model High School — GPA 5.00' }, // ✏️ check the year
]

// ✏️ Add `live: 'https://...'` to show a "Live ↗" button
export const projects = [
  {
    group: 'mern stack', name: 'University Management System',
    desc: 'Role-based platform for Admin, Teachers and Students — attendance, results with GPA/CGPA, courses, departments and notices.',
    tags: ['MongoDB', 'Express', 'React', 'Node', 'JWT'],
    repo: 'https://github.com/shamim-01/university_management', shot: '/images/projects/university.png',
    role: 'Full-stack engineer',
    impact: '3 role-based experiences with GPA/CGPA automation',
    problem: 'Three roles needed different permissions and views in one codebase, and GPA/CGPA had to stay accurate as results were entered.',
    solution: 'JWT-based role middleware gates routes and UI per role, and a grading module recalculates GPA/CGPA on every result update instead of storing stale totals.',
  },
  {
    group: 'mern stack', name: 'Book Management System',
    desc: 'Full-stack app to manage books, borrow/return, write reviews, track reading progress and view stats on a dashboard.',
    tags: ['MongoDB', 'Express', 'React', 'Node', 'JWT'],
    repo: 'https://github.com/shamim-01/book-management', shot: '/images/projects/book.png',
    role: 'Full-stack engineer',
    impact: 'Unified stock, reviews and reading progress',
    problem: "Available copies had to stay correct across simultaneous borrow/return actions, while also tracking each user's reading progress and reviews.",
    solution: 'Borrow/return is modeled as atomic MongoDB updates tied to book stock, with a separate progress schema per user-book pair shown on a stats dashboard.',
  },
  {
    group: 'data analysis', name: 'HR Analytics',
    desc: 'Employee attrition, workforce trends and HR insights from ~1,000 records, analyzed with PostgreSQL and an Excel dashboard.',
    tags: ['PostgreSQL', 'SQL', 'Excel'],
    repo: 'https://github.com/shamim-01/HR-Analytics-PostgreSQL-SQL-Excel', shot: '/images/projects/dashboard.png',
    role: 'Data analyst',
    impact: 'Approximately 1,000 records cleaned and visualized',
    problem: '~1,000 raw HR records had inconsistent formatting, duplicates and mixed date formats, making attrition trends unreliable.',
    solution: 'Cleaned the data in PostgreSQL (deduplication, date normalization), then built an Excel dashboard with pivot-based KPIs for attrition and workforce trends.',
  },
  {
    group: 'data analysis', name: 'E-Commerce Sales Analysis',
    desc: 'End-to-end sales & profit analysis — data cleaning, KPIs, category/regional breakdowns and ranking queries, visualized in Power BI.',
    tags: ['PostgreSQL', 'SQL', 'Power BI'],
    repo: 'https://github.com/shamim-01/E-commerce_sales_Analysis-', shot: '/images/projects/e-commarce.png',
    role: 'Data analyst',
    impact: 'Category and region drill-down reporting',
    problem: 'Raw transactional sales data needed heavy cleaning before breakdowns, rankings and KPIs could be trusted.',
    solution: 'SQL cleaning and KPI queries in PostgreSQL, then a Power BI dashboard with drill-down by category and region to show profit and sales trends.',
  },
  {
    group: 'react', name: 'The Coding Journey',
    desc: 'A learning-platform landing page with reusable components, responsive layouts and Framer Motion animations throughout.',
    tags: ['React', 'Vite', 'Tailwind', 'Framer Motion'],
    repo: 'https://github.com/shamim-01/React-project-coding_journey', shot: '/images/projects/react.png',
    role: 'Frontend engineer',
    impact: 'Reusable motion-driven landing page system',
    problem: 'Needed a landing page that felt alive instead of static, while staying fast and reusable across multiple pages.',
    solution: 'A component library in React + Vite + Tailwind, with Framer Motion animations tuned to feel purposeful without hurting performance.',
  },
]
