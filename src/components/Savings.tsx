import GradientBg from './ui/GradientBg'
import CountUp from './ui/CountUp'
import ScrollReveal from './ui/ScrollReveal'
import Typewriter from './ui/Typewriter'
import type { RetrospectiveData } from '../data/types'

interface SavingsProps {
  savings: RetrospectiveData['savings']
}

const breakdownIcons: Record<string, string> = {
  'por reservas antecipadas': '\u{1F4C5}',
  'por aderencia a politica': '\u2713',
  'por self-booking': '\u{1F5A5}',
}

export default function Savings({ savings }: SavingsProps) {
  return (
    <GradientBg variant="savings">
      {/* Accent glow behind main number */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-onfly-400/10 blur-[150px] animate-pulse-glow pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20">
        <ScrollReveal className="mb-4">
          <p className="text-lg sm:text-xl text-onfly-300/60 font-light text-center">Em economia total</p>
        </ScrollReveal>

        {/* Big hero number */}
        <ScrollReveal className="mb-14 text-center">
          <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight">
            <CountUp to={savings.totalSaved} prefix="R$ " suffix={savings.totalSavedUnit} decimals={1} duration={3} />
          </div>
          <p className="mt-3 text-xl sm:text-2xl text-onfly-300/70 font-light">economizados</p>
        </ScrollReveal>

        {/* Breakdown cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl w-full mb-14">
          {savings.breakdown.map((item, i) => (
            <ScrollReveal key={item.label} delay={0.3 + i * 0.15}>
              <div className="relative p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center group hover:bg-white/[0.08] transition-colors duration-500">
                <div className="text-2xl mb-3">{breakdownIcons[item.label] || '\u{1F4B0}'}</div>
                <div className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  R$ {item.value},{item.value % 1 === 0 ? '0' : String(item.value).split('.')[1]}{item.unit}
                </div>
                <p className="text-sm text-onfly-200/60 font-light">{item.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Insight */}
        <div className="max-w-2xl text-center">
          <Typewriter
            text={savings.insightText}
            className="text-lg sm:text-xl text-onfly-200/70 font-light leading-relaxed"
            speed={30}
            delay={1000}
          />
        </div>
      </div>
    </GradientBg>
  )
}
