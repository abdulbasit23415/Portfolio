import { Workflow } from './Workflow'
import Image from 'next/image'
import { ArrowDownRight, Download } from 'lucide-react'

export function HeroSection() {
  return (
    <section id="home" aria-labelledby="intro-name" className="console-intro">
      <div>
        <p className="console-label mb-5">Abdul Basit · Lahore, Pakistan</p>
        <h1 id="intro-name">AI implementation <span>&amp; automation specialist.</span></h1>
        <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">
          I build chatbots that answer customer questions, tools that run email campaigns, and the web applications behind them.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="console-button" href="#projects">View my work <ArrowDownRight size={15} /></a>
          <a className="console-button" href="/ABDUL_BASIT_RESUME.pdf" download>Download CV <Download size={15} /></a>
        </div>
        <p className="mt-5 flex gap-5 text-sm"><a href="https://github.com/abdulbasit23415">GitHub ↗</a><a href="https://linkedin.com/in/abdulbasit-kashif0003">LinkedIn ↗</a></p>
      </div>
      <figure className="console-portrait">
        <Image src="/abdul-basit.webp" alt="Abdul Basit" fill priority sizes="(min-width: 900px) 260px, 200px" className="object-cover" />
      </figure>
      <dl className="console-facts">
        <div><dt>Role</dt><dd>AI implementation<br />Systems integration</dd></div>
        <div><dt>Location</dt><dd>Lahore, Pakistan</dd></div>
        <div><dt>Availability</dt><dd>Open to opportunities</dd></div>
      </dl>
      <Workflow />
    </section>
  )
}
