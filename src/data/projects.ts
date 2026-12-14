type ProjectCard = {
  title: string
  description: string
  technologies: string[]
  link: string
  category: string
}

export const githubProfileUrl = 'https://github.com/abdulbasit23415'

export const allProjects: ProjectCard[] = [
  {
    title: 'AI Power Email',
    description: 'AI-powered email marketing platform with AI-generated content, automated campaigns, intelligent A/B testing, follow-ups, and deliverability optimization.',
    technologies: ['Next.js', 'Python', 'OpenAI', 'PostgreSQL'],
    link: 'https://aipoweremail.com/',
    category: 'AI/Full Stack',
  },
  {
    title: 'AI RAG Chatbot',
    description: 'AI-powered customer support platform that lets businesses train and deploy intelligent chatbots using RAG, LLMs, and custom knowledge bases.',
    technologies: ['RAG', 'LLMs', 'Pinecone', 'Next.js', 'Python'],
    link: 'https://airagchatbot.com',
    category: 'AI',
  },
  {
    title: 'WhatsApp Business Chatbot',
    description: 'Final-year AI-powered WhatsApp chatbot for customer support and business workflow automation with webhooks and multi-user sessions.',
    technologies: ['Python', 'WhatsApp API', 'FastAPI', 'Webhooks'],
    link: githubProfileUrl,
    category: 'AI/Automation',
  },
  {
    title: 'UMT HR & Faculty Management',
    description: 'Web-based portal for HR, faculty, and admin management with responsive UI, routing, and backend communication.',
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'Neon DB'],
    link: githubProfileUrl,
    category: 'Full Stack',
  },
  {
    title: 'Instagram Insights Scraper',
    description: 'Full-stack data extraction tool for collecting posts, reels, profiles, and engagement data for analytics.',
    technologies: ['Python', 'FastAPI', 'Apify Crawlee', 'PostgreSQL'],
    link: githubProfileUrl,
    category: 'Data Science',
  },
  {
    title: 'Hand Gesture Recognition',
    description: 'Real-time computer vision system using MediaPipe, OpenCV, and CNNs to classify hand gestures.',
    technologies: ['OpenCV', 'MediaPipe', 'CNN', 'Python'],
    link: githubProfileUrl,
    category: 'Computer Vision',
  },
  {
    title: 'Crypto Price Prediction',
    description: 'Machine learning system for forecasting cryptocurrency prices with real-time API data and multiple predictive models.',
    technologies: ['Random Forest', 'LSTM', 'ANN', 'Python'],
    link: githubProfileUrl,
    category: 'Machine Learning',
  },
  {
    title: 'Library Management System',
    description: 'Team-based Python and SQL application for book records, borrow and return tracking, fines, search, and reporting.',
    technologies: ['Python', 'SQL Server', 'OOP', 'Database Design'],
    link: githubProfileUrl,
    category: 'Full Stack',
  },
  {
    title: 'Fashion Connect',
    description: 'Dynamic fashion platform built with Next.js and Strapi CMS for designers to showcase collections and users to browse content.',
    technologies: ['Next.js', 'Strapi CMS', 'TypeScript', 'Zustand'],
    link: githubProfileUrl,
    category: 'Full Stack',
  },
]

export const categories = ['All', ...Array.from(new Set(allProjects.map((p) => p.category)))]
