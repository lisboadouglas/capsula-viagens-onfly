import GradientBg from './ui/GradientBg'
import CountUp from './ui/CountUp'
import ScrollReveal from './ui/ScrollReveal'
import type { RetrospectiveData } from '../data/types'

interface BigNumbersProps {
  bigNumbers: RetrospectiveData['bigNumbers']
}

export default function BigNumbers({ bigNumbers }: BigNumbersProps) {
  const stats = [
    { to: bigNumbers.totalTrips, prefix: '', suffix: '', label: 'viagens realizadas', decimals: 0 },
    { to: bigNumbers.totalManaged, prefix: 'R$ ', suffix: bigNumbers.totalManagedUnit, label: 'em despesas gerenciadas', decimals: 1 },
    { to: bigNumbers.activeCompanies, prefix: '', suffix: '', label: 'empresas ativas', decimals: 0 },
    { to: bigNumbers.connectedCities, prefix: '', suffix: '', label: 'cidades conectadas', decimals: 0 },
  ]

  return (
    <GradientBg variant="numbers">
      {/* Particle dots background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-onfly-400/20 animate-pulse-glow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20">
        <ScrollReveal className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-light text-onfly-200/60 text-center">
            O ano em numeros
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 max-w-5xl w-full">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.15} className="text-center">
              <div className="space-y-3">
                <div className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight">
                  <CountUp
                    to={stat.to}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    duration={2.5}
                    delay={i * 200}
                  />
                </div>
                <p className="text-lg sm:text-xl text-onfly-300/80 font-light">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </GradientBg>
  )
}
