interface SectionTitleProps {
  title: string
  subtitle?: string
  className?: string
}

export function SectionTitle({ title, subtitle, className = '' }: SectionTitleProps) {
  return (
    <header className={`mb-9 border-t border-border pt-6 md:mb-12 ${className}`}>
      <h2 className="font-serif text-4xl font-normal tracking-tight md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{subtitle}</p>}
    </header>
  )
}
