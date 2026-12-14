'use client'

import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

const sections = [['home', 'Home'], ['about', 'About'], ['experience', 'Experience'], ['projects', 'Projects'], ['skills', 'Expertise'], ['contact', 'Contact']]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
    }, { rootMargin: '-8% 0px -64% 0px' })
    for (const [id] of sections) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <nav aria-label="Main navigation" className="site-nav fixed inset-x-0 top-0 z-50" onKeyDown={event => {
      if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() }
    }}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5">
        <a href="#home" aria-label="AB. Abdul Basit, home" onClick={() => setOpen(false)} className="brand-mark">AB<span>.</span></a>
        <button ref={toggle} className="order-last grid size-11 place-items-center lg:hidden" aria-label="Navigation menu" aria-expanded={open} aria-controls="main-links" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <div id="main-links" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col border-b bg-background p-4 lg:static lg:flex lg:flex-row lg:gap-4 lg:border-0 lg:p-0`}>
          {sections.map(([id,label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} className="p-2 text-sm aria-current:text-primary" onClick={() => setOpen(false)}>{label}</a>)}
        </div>
        <a href="/ABDUL_BASIT_RESUME.pdf" download className="console-button">Download CV</a>
      </div>
    </nav>
  )
}
