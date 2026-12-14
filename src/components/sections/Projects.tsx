'use client'

import React, { useState } from 'react'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { ArrowUpRight } from 'lucide-react'

type ProjectCard = {
  title: string
  description: string
  technologies: string[]
  link: string
  github: string
  category: string
}

const githubProfileUrl = 'https://github.com/abdulbasit23415'

const allProjects: ProjectCard[] = [
  {
    title: 'AI Power Email',
    description: 'AI-powered email marketing platform with AI-generated content, automated campaigns, intelligent A/B testing, follow-ups, and deliverability optimization.',
    technologies: ['Next.js', 'Python', 'OpenAI', 'PostgreSQL'],
    link: 'https://aipoweremail.com/',
    github: githubProfileUrl,
    category: 'AI/Full Stack',
  },
  {
    title: 'AI RAG Chatbot',
    description: 'AI-powered customer support platform that lets businesses train and deploy intelligent chatbots using RAG, LLMs, and custom knowledge bases.',
    technologies: ['RAG', 'LLMs', 'Pinecone', 'Next.js', 'Python'],
    link: 'https://airagchatbot.com',
    github: githubProfileUrl,
    category: 'AI',
  },
  {
    title: 'WhatsApp Business Chatbot',
    description: 'Final-year AI-powered WhatsApp chatbot for customer support and business workflow automation with webhooks and multi-user sessions.',
    technologies: ['Python', 'WhatsApp API', 'FastAPI', 'Webhooks'],
    link: githubProfileUrl,
    github: githubProfileUrl,
    category: 'AI/Automation',
  },
  {
    title: 'UMT HR & Faculty Management',
    description: 'Web-based portal for HR, faculty, and admin management with responsive UI, routing, and backend communication.',
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'Neon DB'],
    link: githubProfileUrl,
    github: githubProfileUrl,
    category: 'Full Stack',
  },
  {
    title: 'Instagram Insights Scraper',
    description: 'Full-stack data extraction tool for collecting posts, reels, profiles, and engagement data for analytics.',
    technologies: ['Python', 'FastAPI', 'Apify Crawlee', 'PostgreSQL'],
    link: githubProfileUrl,
    github: githubProfileUrl,
    category: 'Data Science',
  },
  {
    title: 'Hand Gesture Recognition',
    description: 'Real-time computer vision system using MediaPipe, OpenCV, and CNNs to classify hand gestures.',
    technologies: ['OpenCV', 'MediaPipe', 'CNN', 'Python'],
    link: githubProfileUrl,
    github: githubProfileUrl,
    category: 'Computer Vision',
  },
  {
    title: 'Crypto Price Prediction',
    description: 'Machine learning system for forecasting cryptocurrency prices with real-time API data and multiple predictive models.',
    technologies: ['Random Forest', 'LSTM', 'ANN', 'Python'],
    link: githubProfileUrl,
    github: githubProfileUrl,
    category: 'Machine Learning',
  },
  {
    title: 'Library Management System',
    description: 'Team-based Python and SQL application for book records, borrow and return tracking, fines, search, and reporting.',
    technologies: ['Python', 'SQL Server', 'OOP', 'Database Design'],
    link: githubProfileUrl,
    github: githubProfileUrl,
    category: 'Full Stack',
  },
  {
    title: 'Fashion Connect',
    description: 'Dynamic fashion platform built with Next.js and Strapi CMS for designers to showcase collections and users to browse content.',
    technologies: ['Next.js', 'Strapi CMS', 'TypeScript', 'Zustand'],
    link: githubProfileUrl,
    github: githubProfileUrl,
    category: 'Full Stack',
  },
]

const categories = ['All', ...Array.from(new Set(allProjects.map((p) => p.category)))]

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects = activeFilter === 'All'
    ? allProjects
    : allProjects.filter((p) => p.category === activeFilter)

  return (
    <section id="projects" aria-label="Selected work" className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-20">
      <SectionTitle title="Selected projects" />
      <div className="mb-6 flex flex-wrap gap-x-5 gap-y-2">
        {categories.map(category => (
          <button key={category} aria-pressed={activeFilter === category} onClick={() => setActiveFilter(category)}
            className="py-2 text-sm text-muted-foreground hover:text-foreground aria-pressed:text-primary aria-pressed:underline underline-offset-8">
            {category}
          </button>
        ))}
      </div>
      <div className="project-index">
      {filteredProjects.map(project => (
        <article key={project.title} className="project-panel">
          <small className="console-label">{String(allProjects.indexOf(project) + 1).padStart(2, '0')} / {project.category}</small>
          <h3 className="text-xl font-semibold">{project.title}</h3>
          <div>
            <p className="leading-relaxed text-foreground/85">{project.description}</p>
            <p className="mt-3 text-sm text-muted-foreground">{project.technologies.join(' · ')}</p>
          </div>
          <a href={project.link} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-primary hover:underline md:justify-self-end">
            {project.link === githubProfileUrl ? 'GitHub profile' : 'Visit site'} <ArrowUpRight size={16} />
          </a>
        </article>
      ))}
      </div>
    </section>
  )
}
