import { SectionTitle } from '@/components/ui/SectionTitle'

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6">
      <SectionTitle title="About me" />
      <p className="max-w-3xl text-xl leading-relaxed">I’m Abdul Basit, an AI Implementation &amp; Automation Specialist in Lahore, Pakistan. At Excels Tech Solution LLC, I connect language models to the tools people already use, from WhatsApp support to document processing.</p>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">My work spans the full path from a webhook to the database behind it. Python, FastAPI, PostgreSQL and Next.js let me build the integration and the interface a team uses to manage it.</p>
    </section>
  )
}
