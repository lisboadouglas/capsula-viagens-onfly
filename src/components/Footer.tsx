import ScrollReveal from './ui/ScrollReveal'

interface FooterProps {
  year: number
  logoUrl: string
}

export default function Footer({ year, logoUrl }: FooterProps) {
  return (
    <footer className="gradient-footer py-16 px-6">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center space-y-8">
        {/* Logo */}
        <ScrollReveal>
          <div className="flex items-center gap-3">
            <img
              src={logoUrl}
              alt="Onfly"
              className="h-8 brightness-200"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="text-sm text-white/30 font-light tracking-wide">Wrapped Onfly {year}</p>
        </ScrollReveal>

        {/* Links */}
        <ScrollReveal delay={0.2}>
          <div className="flex items-center gap-6 text-sm text-white/30">
            <a href="#" className="hover:text-white/60 transition-colors duration-300">
              Sobre a Onfly
            </a>
            <span className="text-white/10">&middot;</span>
            <a href="#" className="hover:text-white/60 transition-colors duration-300">
              Termos
            </a>
            <span className="text-white/10">&middot;</span>
            <a href="#" className="hover:text-white/60 transition-colors duration-300">
              Privacidade
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className="text-xs text-white/20 font-light">
            Transforme viagens em inteligencia.
          </p>
        </ScrollReveal>
      </div>
    </footer>
  )
}
