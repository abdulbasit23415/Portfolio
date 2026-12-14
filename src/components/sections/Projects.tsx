'use client'

import React, { useState } from 'react'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { ArrowUpRight } from 'lucide-react'

import { allProjects, categories, githubProfileUrl } from '@/data/projects'

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects = activeFilter === 'All'
    ? allProjects
    : allProjects.filter((p) => p.category === activeFilter)

  return (
    <section id="projects" aria-label="Selected work" className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-20">
      <SectionTitle title="Selected projects" />
      {activeFilter === 'All' && <article className="featured-study">
        <div><p className="console-label">Campaign automation / Case study</p><h3>AI Power Email</h3>
        <p>One workspace for writing personalized email, scheduling campaigns and following up on replies.</p>
        <a href="https://aipoweremail.com/" className="console-button">Visit platform ↗</a></div>
        <figure><figcaption className="console-label">Campaign architecture</figcaption>
          <ol>{['Contact files & CRM', 'API / MCP integration', 'AI personalization', 'Rate-limited campaign queue', 'SMTP delivery & IMAP sync'].map(stage => <li key={stage}>{stage}</li>)}</ol>
        </figure>
        <details><summary>Read the implementation notes</summary>
          <p>Campaign teams need to keep contacts, drafts and delivery status in sync. PostgreSQL and Supabase support campaign data. A queue separates message preparation from delivery so sending limits can be applied across a campaign.</p>
          <p>SMTP handles outgoing mail and IMAP synchronizes mailbox activity. Retry handling and duplicate-send prevention address the same operational challenge: a temporary delivery error should be recoverable without mailing a contact twice.</p>
        </details>
      </article>}
      <div className="mb-6 flex flex-wrap gap-x-5 gap-y-2">
        {categories.map(category => (
          <button key={category} aria-pressed={activeFilter === category} onClick={() => setActiveFilter(category)}
            className="py-2 text-sm text-muted-foreground hover:text-foreground aria-pressed:text-primary aria-pressed:underline underline-offset-8">
            {category}
          </button>
        ))}
      </div>
      <div className="project-index">
      {filteredProjects.filter(project => activeFilter !== 'All' || project.title !== 'AI Power Email').map(project => (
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
