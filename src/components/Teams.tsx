import { motion } from 'framer-motion'
import GradientBg from './ui/GradientBg'
import ScrollReveal from './ui/ScrollReveal'
import type { RetrospectiveData } from '../data/types'

interface TeamsProps {
  teams: RetrospectiveData['teams']
}

const teamIcons: Record<string, React.ReactNode> = {
  envelope: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.384-3.19A2.625 2.625 0 013 9.664V5.25A2.25 2.25 0 015.25 3h13.5A2.25 2.25 0 0121 5.25v4.414a2.625 2.625 0 01-3.036 2.316l-5.384 3.19a2.25 2.25 0 01-2.16 0z" />
    </svg>
  ),
  trophy: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.003 6.003 0 01-5.54 0" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </svg>
  ),
}

const teamGradients = [
  'from-onfly-400/20 to-onfly-500/5',
  'from-amber-400/20 to-amber-500/5',
  'from-emerald-400/20 to-emerald-500/5',
]

export default function Teams({ teams }: TeamsProps) {
  return (
    <GradientBg variant="teams">
      {/* Traveling dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => {
          const xDrift = (i % 2 === 0 ? 1 : -1) * (40 + (i * 17) % 160)
          const yDrift = (i % 3 === 0 ? 1 : -1) * (30 + (i * 13) % 170)
          return (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-onfly-400/30"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 43) % 100}%`,
              }}
              animate={{
                x: [0, xDrift],
                y: [0, yDrift],
                opacity: [0.1, 0.5, 0.1],
              }}
              transition={{
                duration: 8 + (i % 8),
                repeat: Infinity,
                repeatType: 'reverse',
                delay: (i * 0.7) % 5,
              }}
            />
          )
        })}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20">
        <ScrollReveal className="mb-14 text-center max-w-2xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Por tras dos numeros, tem gente fazendo acontecer.
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">
          {teams.map((item, i) => (
            <ScrollReveal key={item.name} delay={i * 0.2}>
              <motion.div
                className={`relative p-7 rounded-3xl bg-gradient-to-br ${teamGradients[i % teamGradients.length]} border border-white/10 backdrop-blur-sm h-full`}
                whileHover={{ y: -4, transition: { duration: 0.3 } }}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/70">
                      {teamIcons[item.icon] || teamIcons.star}
                    </div>
                    <span className="text-xs uppercase tracking-[0.2em] text-white/40 font-medium">
                      {item.highlight}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">{item.name}</h3>
                  <p className="text-base text-onfly-200/60 font-light">{item.detail}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </GradientBg>
  )
}
