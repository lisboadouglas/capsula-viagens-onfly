import { motion } from 'framer-motion'
import GradientBg from './ui/GradientBg'
import ScrollReveal from './ui/ScrollReveal'
import Typewriter from './ui/Typewriter'
import { useInViewOnce } from '../hooks/useInViewOnce'
import type { RetrospectiveData } from '../data/types'

interface RhythmProps {
  rhythm: RetrospectiveData['rhythm']
}

export default function Rhythm({ rhythm }: RhythmProps) {
  const [ref, isInView] = useInViewOnce(0.2)

  const months = rhythm.monthlyVolume.map((m) => ({
    label: m.shortMonth,
    value: m.trips,
  }))

  const maxValue = Math.max(...months.map((m) => m.value))

  return (
    <GradientBg variant="rhythm">
      {/* Subtle grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div
        ref={ref}
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20"
      >
        <ScrollReveal className="mb-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-light text-onfly-200/60">O ritmo do ano</h2>
        </ScrollReveal>

        {/* Bar chart */}
        <div className="w-full max-w-4xl mb-12">
          <div className="flex items-end justify-between gap-2 sm:gap-3 h-[300px] sm:h-[400px]">
            {months.map((month, i) => {
              const heightPercent = (month.value / maxValue) * 100
              const isMax = month.value === maxValue
              const isMin = month.value === Math.min(...months.map((m) => m.value))
              return (
                <div key={month.label} className="flex flex-col items-center flex-1 h-full justify-end">
                  <motion.div
                    className={`w-full rounded-t-lg relative ${
                      isMax
                        ? 'bg-gradient-to-t from-onfly-400 to-onfly-300'
                        : isMin
                          ? 'bg-gradient-to-t from-onfly-800/80 to-onfly-700/60'
                          : 'bg-gradient-to-t from-onfly-400/40 to-onfly-400/20'
                    }`}
                    initial={{ height: 0 }}
                    animate={isInView ? { height: `${heightPercent}%` } : { height: 0 }}
                    transition={{
                      duration: 1,
                      delay: i * 0.08,
                      ease: [0.25, 0.1, 0.25, 1],
                    }}
                  >
                    {(isMax || isMin) && (
                      <motion.div
                        className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ delay: 1.5 + i * 0.08 }}
                      >
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded-full ${
                            isMax ? 'bg-onfly-400/20 text-onfly-300' : 'bg-white/5 text-white/50'
                          }`}
                        >
                          {isMax ? 'Pico' : 'Baixa'}
                        </span>
                      </motion.div>
                    )}
                  </motion.div>
                  <span className="mt-3 text-xs sm:text-sm text-white/50 font-medium">{month.label}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Insight text */}
        <div className="max-w-2xl text-center">
          <Typewriter
            text={`${rhythm.peakMonth} foi o mes mais intenso. ${rhythm.lowMonth}, o mais tranquilo.`}
            className="text-xl sm:text-2xl md:text-3xl font-semibold text-white/90 leading-relaxed"
            speed={35}
            delay={1500}
          />
          <ScrollReveal delay={0.5}>
            <p className="mt-4 text-base sm:text-lg text-onfly-200/50 font-light">
              O ritmo das viagens corporativas acompanha o pulso dos negocios.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </GradientBg>
  )
}
