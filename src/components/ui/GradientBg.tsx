interface GradientBgProps {
  variant: 'hero' | 'numbers' | 'map' | 'rhythm' | 'savings' | 'profiles' | 'ai' | 'teams' | 'cta' | 'footer'
  children: React.ReactNode
  className?: string
  id?: string
}

const variantClasses: Record<GradientBgProps['variant'], string> = {
  hero: 'gradient-hero',
  numbers: 'gradient-numbers',
  map: 'gradient-map',
  rhythm: 'gradient-rhythm',
  savings: 'gradient-savings',
  profiles: 'gradient-profiles',
  ai: 'gradient-ai',
  teams: 'gradient-teams',
  cta: 'gradient-cta',
  footer: 'gradient-footer',
}

export default function GradientBg({ variant, children, className = '', id }: GradientBgProps) {
  return (
    <section
      id={id}
      className={`relative min-h-screen overflow-hidden ${variantClasses[variant]} ${className}`}
    >
      {children}
    </section>
  )
}
