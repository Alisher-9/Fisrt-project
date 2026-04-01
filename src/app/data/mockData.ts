export const visitors = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah.j@example.com', country: 'United States', flag: '🇺🇸', time: '2 min ago', date: '2026-03-20' },
  { id: 2, name: 'Michael Chen', email: 'mchen@example.com', country: 'China', flag: '🇨🇳', time: '5 min ago', date: '2026-03-20' },
  { id: 3, name: 'Emma Schmidt', email: 'emma.s@example.com', country: 'Germany', flag: '🇩🇪', time: '12 min ago', date: '2026-03-20' },
  { id: 4, name: 'Raj Patel', email: 'raj.p@example.com', country: 'India', flag: '🇮🇳', time: '23 min ago', date: '2026-03-20' },
  { id: 5, name: 'Sophie Martin', email: 'sophie.m@example.com', country: 'France', flag: '🇫🇷', time: '1 hour ago', date: '2026-03-20' },
  { id: 6, name: 'Lucas Silva', email: 'lucas.s@example.com', country: 'Brazil', flag: '🇧🇷', time: '2 hours ago', date: '2026-03-20' },
  { id: 7, name: 'Yuki Tanaka', email: 'yuki.t@example.com', country: 'Japan', flag: '🇯🇵', time: '3 hours ago', date: '2026-03-19' },
  { id: 8, name: 'Oliver Brown', email: 'oliver.b@example.com', country: 'United Kingdom', flag: '🇬🇧', time: '4 hours ago', date: '2026-03-19' },
];

export const messages = [
  { 
    id: 1, 
    name: 'Alice Walker', 
    email: 'alice.w@company.com', 
    subject: 'Project Collaboration Opportunity',
    message: 'Hi! I came across your portfolio and I\'m really impressed with your work on the e-commerce platform. We have an exciting project that I think would be perfect for your skills. Would you be interested in discussing a potential collaboration?', 
    time: '10 min ago',
    date: '2026-03-20',
    read: false,
    starred: false
  },
  { 
    id: 2, 
    name: 'David Kim', 
    email: 'david.k@startup.io', 
    subject: 'Full-Stack Developer Position',
    message: 'Hello! We\'re a fast-growing startup looking for a talented full-stack developer. After reviewing your portfolio, I believe you would be an excellent fit for our team. Are you currently open to new opportunities?', 
    time: '1 hour ago',
    date: '2026-03-20',
    read: false,
    starred: true
  },
  { 
    id: 3, 
    name: 'Jennifer Martinez', 
    email: 'j.martinez@design.com', 
    subject: 'Question about your React project',
    message: 'Hi there! I loved your React dashboard project. I\'m working on something similar and was wondering if you could share some insights about your architecture decisions. Thanks!', 
    time: '3 hours ago',
    date: '2026-03-20',
    read: true,
    starred: false
  },
  { 
    id: 4, 
    name: 'Thomas Anderson', 
    email: 'thomas.a@tech.com', 
    subject: 'Speaking Opportunity',
    message: 'We\'re organizing a tech conference next month and would love to have you as a speaker. Your expertise in modern web development would be invaluable to our audience.', 
    time: '5 hours ago',
    date: '2026-03-19',
    read: true,
    starred: false
  },
  { 
    id: 5, 
    name: 'Maria Garcia', 
    email: 'maria.g@consultancy.com', 
    subject: 'Freelance Project Inquiry',
    message: 'Hello! Our client needs help building a custom CRM system. Based on your experience, I think you\'d be perfect for this project. The budget is flexible. Interested?', 
    time: '1 day ago',
    date: '2026-03-19',
    read: true,
    starred: true
  },
];

export const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with payment integration, inventory management, and real-time analytics.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80',
    skills: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    liveUrl: 'https://example.com/ecommerce',
    githubUrl: 'https://github.com/example/ecommerce'
  },
  {
    id: 2,
    title: 'Project Management Dashboard',
    description: 'Real-time collaborative dashboard for agile teams with task tracking, time management, and reporting.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    skills: ['Vue.js', 'Firebase', 'TypeScript', 'Tailwind'],
    liveUrl: 'https://example.com/dashboard',
    githubUrl: 'https://github.com/example/dashboard'
  },
  {
    id: 3,
    title: 'AI Chat Application',
    description: 'Intelligent chatbot with natural language processing, sentiment analysis, and multi-language support.',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80',
    skills: ['Python', 'OpenAI', 'React', 'WebSocket'],
    liveUrl: 'https://example.com/chat',
    githubUrl: 'https://github.com/example/chat'
  },
  {
    id: 4,
    title: 'Social Media Analytics',
    description: 'Comprehensive analytics platform for social media metrics, engagement tracking, and content optimization.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    skills: ['Next.js', 'PostgreSQL', 'Redis', 'Chart.js'],
    liveUrl: 'https://example.com/analytics',
    githubUrl: 'https://github.com/example/analytics'
  },
  {
    id: 5,
    title: 'Fitness Tracking App',
    description: 'Mobile-first fitness application with workout planning, nutrition tracking, and progress visualization.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    skills: ['React Native', 'GraphQL', 'AWS', 'Redux'],
    liveUrl: 'https://example.com/fitness',
    githubUrl: 'https://github.com/example/fitness'
  },
  {
    id: 6,
    title: 'Video Streaming Platform',
    description: 'Netflix-like streaming service with video encoding, adaptive streaming, and personalized recommendations.',
    image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&q=80',
    skills: ['React', 'AWS Lambda', 'DynamoDB', 'FFmpeg'],
    liveUrl: 'https://example.com/streaming',
    githubUrl: 'https://github.com/example/streaming'
  },
];

export const trafficData = [
  { date: 'Mar 14', visitors: 245 },
  { date: 'Mar 15', visitors: 312 },
  { date: 'Mar 16', visitors: 289 },
  { date: 'Mar 17', visitors: 398 },
  { date: 'Mar 18', visitors: 421 },
  { date: 'Mar 19', visitors: 456 },
  { date: 'Mar 20', visitors: 523 },
];

export const countryData = [
  { country: 'United States', flag: '🇺🇸', visitors: 1243 },
  { country: 'China', flag: '🇨🇳', visitors: 892 },
  { country: 'Germany', flag: '🇩🇪', visitors: 654 },
  { country: 'India', flag: '🇮🇳', visitors: 587 },
  { country: 'United Kingdom', flag: '🇬🇧', visitors: 432 },
  { country: 'France', flag: '🇫🇷', visitors: 398 },
  { country: 'Brazil', flag: '🇧🇷', visitors: 321 },
  { country: 'Japan', flag: '🇯🇵', visitors: 289 },
];

export const recentActivity = [
  { type: 'visitor', message: 'New visitor from United States', time: '2 min ago' },
  { type: 'message', message: 'New message from Alice Walker', time: '10 min ago' },
  { type: 'visitor', message: 'New visitor from China', time: '15 min ago' },
  { type: 'message', message: 'New message from David Kim', time: '1 hour ago' },
  { type: 'visitor', message: 'New visitor from Germany', time: '2 hours ago' },
];

export const cvData = {
  fullName: 'John Developer',
  title: 'Full-Stack Developer',
  email: 'john.dev@example.com',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  about: 'Passionate full-stack developer with 5+ years of experience building scalable web applications. Specialized in React, Node.js, and cloud architecture. Love solving complex problems and creating elegant user experiences.',
  skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'MongoDB', 'GraphQL', 'Docker', 'Python'],
  experience: [
    {
      id: 1,
      position: 'Senior Full-Stack Developer',
      company: 'Tech Innovations Inc.',
      period: '2023 - Present',
      description: 'Leading development of cloud-based SaaS platform serving 10K+ users.'
    },
    {
      id: 2,
      position: 'Full-Stack Developer',
      company: 'Digital Solutions Ltd.',
      period: '2021 - 2023',
      description: 'Built e-commerce platforms and internal tools using modern tech stack.'
    },
    {
      id: 3,
      position: 'Frontend Developer',
      company: 'Startup Co.',
      period: '2019 - 2021',
      description: 'Developed responsive web applications and improved site performance by 40%.'
    },
  ],
  education: [
    {
      id: 1,
      degree: 'B.S. Computer Science',
      school: 'University of Technology',
      year: '2019'
    }
  ]
};

export const siteSettings = {
  heroTitle: 'Full-Stack Developer & Problem Solver',
  heroSubtitle: 'Building modern web applications that make a difference',
  aboutText: 'I\'m a passionate developer with expertise in creating scalable, user-friendly applications.',
  contactEmail: 'contact@example.com',
  contactPhone: '+1 (555) 123-4567',
  socialLinks: {
    github: 'https://github.com/example',
    linkedin: 'https://linkedin.com/in/example',
    twitter: 'https://twitter.com/example'
  }
};
